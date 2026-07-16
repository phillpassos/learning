```markdown
# CLAUDE Project Setup

## Project Overview

This project is designed to demonstrate the use of the CLAUDE Code CLI for managing and deploying projects. It includes the following components:
- Build instructions
- Project commands
- Environment configuration

## Build Instructions

### Dependencies
1. Install Node.js and npm:
   ```bash
   sudo apt update
   sudo apt install -y nodejs npm
   ```

2. Install project dependencies:
   ```bash
   npm install
   ```

### Environment Configuration
1. Set environment variables:
   ```bash
   export CLAUDE_PROJECT_DIR="javascript/claude-ollama"
   export CLAUDE_MODEL="claude-3-sonnet-20240709"
   ```

2. Configure CLAUDE settings:
   ```bash
   claude config
   ```

### Build Process
1. Compile and build the project:
   ```bash
   npm run build
   ```

## Project Commands

### Development Commands
1. Start the development server:
   ```bash
   npm start
   ```

2. Run tests:
   ```bash
   npm test
   ```

### Deployment Commands
1. Deploy the project:
   ```bash
   npm run deploy
   ```

### Custom Commands
1. Custom build command:
   ```bash
   npm run custom-build
   ```

## Environment Variables

- CLAUDE_PROJECT_DIR: Path to the project directory
- CLAUDE_MODEL: Model to use for CLAUDE Code operations

```