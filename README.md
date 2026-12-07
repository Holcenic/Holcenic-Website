# Holcenic website

The website is a React single-page app built with Create React App and CRACO.

## Run locally

```sh
cp .env.example .env.local
```

Create a Web3Forms access key at [web3forms.com](https://web3forms.com/) and set it as `REACT_APP_WEB3FORMS_ACCESS_KEY` in `.env.local`. Restart the development server after changing environment variables.

The access key is included in the browser bundle because Web3Forms uses a public client key. Restrict the key to the production website's domain in the Web3Forms dashboard. Do not put unrelated secrets in `REACT_APP_*` variables.

The booking request and job application forms both use Web3Forms. A submission is only shown as successful after Web3Forms confirms it; missing configuration or delivery errors are surfaced to the visitor.

```sh
yarn start
yarn build
```

For Vercel, add `REACT_APP_WEB3FORMS_ACCESS_KEY` to the project's environment variables for each deployment environment, then redeploy. Create React App embeds environment values at build time.
