@echo off
cd /d "%~dp0"
title Radea al-Udwan
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0serve.ps1"
