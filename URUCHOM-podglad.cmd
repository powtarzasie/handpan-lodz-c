@echo off
cd /d "%~dp0"
start "" http://localhost:4175/
node serwer-lokalny.mjs 4175
