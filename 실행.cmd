@echo off
cd /d "%~dp0"
start "" http://127.0.0.1:8817/index.html
node serve.js "%~dp0." 8817
