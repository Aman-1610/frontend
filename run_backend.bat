@echo off
set "JAVA_HOME=C:\Program Files\Java\jdk-21"
set "PATH=%JAVA_HOME%\bin;%PATH%"
cd backend
echo Starting ShieldAI Backend...
mvn spring-boot:run
