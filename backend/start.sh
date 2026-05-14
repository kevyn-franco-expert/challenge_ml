#!/bin/bash
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"
[ -s "$NVM_DIR/bash_completion" ] && \. "$NVM_DIR/bash_completion"

nvm use

# Use mock mode if no API key is configured
if [ -z "$AI_API_KEY" ] || [ "$AI_API_KEY" = "your_api_key_here" ]; then
  echo "⚠️  No AI_API_KEY configured. Running in MOCK mode."
  export USE_MOCK=true
fi

npm run start:dev
