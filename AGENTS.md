# Project Setup Guide

## Development Guidelines

Below are the verified commands and best practices for working on this project.

## Frontend Commands

**Location**: Run from `src/frontend/`

- **install**: `pnpm install --prefer-offline` - Install dependencies
- **typecheck**: `pnpm typecheck` - Run TypeScript type checking
- **lint & format**: `pnpm fix` - Fix linting and formatting issues
- **build**: `pnpm build` - Create production build

## Backend Commands

**Location**: Run from `src/backend/`

- **install**: `mops install` - Install Motoko dependencies
- **typecheck**: `mops check --fix` - Type check and fix issues
- **build**: `mops build` - Build backend canister

## Integration

**Location**: Run from root directory

- **generate bindings**: `pnpm bindgen` - Generate TypeScript bindings from backend IDL

## Project Notes
