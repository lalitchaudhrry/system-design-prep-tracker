# System Design Prep Tracker

A complete system design roadmap for software engineering interviews in India, from service companies (TCS, Infosys, HCLTech) to product companies and Big Tech (Google, Amazon, Microsoft), plus a serverless web app on AWS that lets a study group tick off every topic together.

**Live app:** https://tinyurl.com/sd-prep-tracker (sign-up needs an invite code from the owner)

## What's inside

| Path | What it is |
|---|---|
| `System_Design_Roadmap_India.pptx` | 51-slide deck: a 24-week roadmap, building blocks, data layer, distributed systems, LLD, HLD, backend/Kafka/database internals, production engineering, a capstone project, the most-asked questions, and a follow-on AI track (Python → ML → GenAI → Agentic AI). Every slide has speaker notes. |
| `build_deck.js` | Generates the deck with [PptxGenJS](https://gitbrent.github.io/PptxGenJS/). |
| `prep-tracker.html` | The tracker page: about 200 topics in 10 phases, a roadmap map that fills as you progress, four colour themes, light and dark mode. |
| `aws/lambda_function.py` | Serverless backend: serves the page, stores progress, and checks the invite code at sign-up. |
| `aws/build_page.py` | Builds the AWS version of the page (Cognito sign-in and API storage) from `prep-tracker.html`. |
| `aws/*.json` | IAM trust/table policies and the Cognito user-pool definition used for deployment. |

## Architecture

```mermaid
flowchart LR
    U[Browser] -->|HTTPS GET /| G[API Gateway<br/>HTTP API]
    U -->|sign up / sign in| C[Amazon Cognito<br/>user pool]
    C -->|pre-sign-up trigger<br/>invite code check| L
    U -->|GET/PUT /api/progress<br/>JWT| G
    G -->|JWT authorizer| C
    G --> L[AWS Lambda<br/>Python 3.12]
    L --> D[(DynamoDB<br/>sd-tracker-progress)]
```

- **One HTTPS endpoint** serves the page and the API, so there's no CORS and no separate static hosting.
- **Cognito** handles email sign-up, verification codes and tokens. The browser calls the Cognito API directly; no SDK is needed.
- **Invite-only sign-up**: a Cognito pre-sign-up Lambda trigger rejects any sign-up without the right code.
- **Per-person progress**: one DynamoDB item per user (`userId` = Cognito `sub`). Each person writes only their own item; everyone in the group can read all of them for the study-group view.
- **Least privilege**: the Lambda role can only `Scan` and `PutItem` on its one table.
- **Cost**: within the AWS free tier for a small group. API throttling is set to 10 requests/second with bursts of 20.

## Deploy your own

Requires the AWS CLI and Python 3. Pick one region and use it everywhere.

```bash
REGION=ap-southeast-2
# 1. Table and Lambda role
aws dynamodb create-table --table-name sd-tracker-progress \
  --attribute-definitions AttributeName=userId,AttributeType=S \
  --key-schema AttributeName=userId,KeyType=HASH --billing-mode PAY_PER_REQUEST --region $REGION
aws iam create-role --role-name sd-tracker-lambda-role --assume-role-policy-document file://aws/trust.json
aws iam attach-role-policy --role-name sd-tracker-lambda-role \
  --policy-arn arn:aws:iam::aws:policy/service-role/AWSLambdaBasicExecutionRole
aws iam put-role-policy --role-name sd-tracker-lambda-role --policy-name sd-tracker-table-access \
  --policy-document file://aws/table-policy.json   # edit the account id and region inside first

# 2. Lambda (page + API + sign-up check); choose your own invite code
python aws/build_page.py $REGION PLACEHOLDER && (cd aws && zip fn.zip lambda_function.py index.html)
aws lambda create-function --function-name sd-tracker-api --runtime python3.12 \
  --handler lambda_function.lambda_handler --role <role-arn> --zip-file fileb://aws/fn.zip \
  --environment "Variables={TABLE_NAME=sd-tracker-progress,INVITE_CODE=<your-code>}" --region $REGION

# 3. Cognito user pool + app client (pool.json sets the pre-sign-up trigger to the Lambda ARN)
aws cognito-idp create-user-pool --cli-input-json file://aws/pool.json --region $REGION
aws cognito-idp create-user-pool-client --user-pool-id <pool-id> --client-name sd-tracker-web \
  --no-generate-secret --explicit-auth-flows ALLOW_USER_PASSWORD_AUTH ALLOW_REFRESH_TOKEN_AUTH --region $REGION
aws lambda add-permission --function-name sd-tracker-api --statement-id cognito-presignup \
  --action lambda:InvokeFunction --principal cognito-idp.amazonaws.com --source-arn <pool-arn>

# 4. HTTP API with a JWT authorizer on /api/*
#    routes: GET /  ·  GET /api/progress (JWT)  ·  PUT /api/progress (JWT); $default stage with auto-deploy;
#    then allow apigateway.amazonaws.com to invoke the Lambda.

# 5. Rebuild the page with the real client id and update the function
python aws/build_page.py $REGION <client-id> && (cd aws && zip -f fn.zip lambda_function.py index.html)
aws lambda update-function-code --function-name sd-tracker-api --zip-file fileb://aws/fn.zip --region $REGION
```

## Updating

Edit `prep-tracker.html` (topics live in the `PLAN` array; styles in the `<style>` block), then repeat step 5.

## Rebuild the deck

```bash
npm install pptxgenjs
node build_deck.js System_Design_Roadmap_India.pptx
```

`build_deck.js` loads an `applyTheme` helper from a local tool path. Remove those two lines if you don't have it; the deck still builds with default theme colours.
