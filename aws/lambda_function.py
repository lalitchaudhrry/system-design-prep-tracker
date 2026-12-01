"""sd-tracker backend: serves the page, stores each person's ticks, and gates sign-up with an invite code.

Routes (API Gateway HTTP API, payload v2):
  GET  /               -> the tracker page (index.html bundled with this function)
  GET  /api/progress   -> everyone's progress            (Cognito JWT required)
  PUT  /api/progress   -> save the caller's own progress (Cognito JWT required)
Also used as the Cognito pre-sign-up trigger.
"""
import json
import os
import time

import boto3

TABLE = boto3.resource("dynamodb").Table(os.environ["TABLE_NAME"])
INVITE_CODE = os.environ.get("INVITE_CODE", "")
MAX_TOPICS = 1000

with open(os.path.join(os.path.dirname(__file__), "index.html"), encoding="utf-8") as f:
    PAGE = f.read()


def _resp(status, body, content_type="application/json"):
    return {
        "statusCode": status,
        "headers": {"Content-Type": content_type, "Cache-Control": "no-store"},
        "body": body if isinstance(body, str) else json.dumps(body),
    }


def _pre_signup(event):
    meta = event["request"].get("clientMetadata") or {}
    code = (meta.get("inviteCode") or "").strip().upper()
    if not INVITE_CODE or code != INVITE_CODE.upper():
        raise Exception("That invite code isn't right. Ask the person who shared this tracker for the code.")
    return event


def _claims(event):
    return event.get("requestContext", {}).get("authorizer", {}).get("jwt", {}).get("claims", {})


def _get_all():
    items, kwargs = [], {}
    while True:
        page = TABLE.scan(**kwargs)
        items += page.get("Items", [])
        if "LastEvaluatedKey" not in page:
            break
        kwargs["ExclusiveStartKey"] = page["LastEvaluatedKey"]
    return [
        {"id": i["userId"], "name": i.get("name", ""), "done": i.get("done", {}), "updatedAt": i.get("updatedAt", "")}
        for i in items
    ]


def _put_mine(event):
    claims = _claims(event)
    sub = claims.get("sub")
    if not sub:
        return _resp(401, {"message": "Sign in again to save your progress."})
    try:
        body = json.loads(event.get("body") or "{}")
    except ValueError:
        return _resp(400, {"message": "The progress data was not valid JSON."})
    done = body.get("done")
    if not isinstance(done, dict) or len(done) > MAX_TOPICS:
        return _resp(400, {"message": "The progress data was not in the expected shape."})
    clean = {str(k)[:120]: str(v)[:10] for k, v in done.items()}
    name = (claims.get("name") or claims.get("email", "").split("@")[0] or "Someone")[:60]
    TABLE.put_item(Item={"userId": sub, "name": name, "done": clean, "updatedAt": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())})
    return _resp(200, {"ok": True})


def lambda_handler(event, context):
    if event.get("triggerSource", "").startswith("PreSignUp"):
        return _pre_signup(event)

    method = event.get("requestContext", {}).get("http", {}).get("method", "GET")
    path = event.get("rawPath", "/")

    if path in ("/", "/index.html") and method == "GET":
        return _resp(200, PAGE, "text/html; charset=utf-8")
    if path == "/api/progress" and method == "GET":
        return _resp(200, {"people": _get_all(), "me": _claims(event).get("sub")})
    if path == "/api/progress" and method == "PUT":
        return _put_mine(event)
    return _resp(404, {"message": "Not found"})
