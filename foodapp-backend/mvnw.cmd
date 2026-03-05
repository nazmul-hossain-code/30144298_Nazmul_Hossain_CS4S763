@REM Maven Wrapper script for Windows
@REM Run from project root: mvnw.cmd spring-boot:run

setlocal
set "MAVEN_PROJECTBASEDIR=%~dp0"
set "WRAPPER_JAR=%MAVEN_PROJECTBASEDIR%.mvn\wrapper\maven-wrapper.jar"
set "WRAPPER_URL=https://repo.maven.apache.org/maven2/org/apache/maven/wrapper/maven-wrapper/3.3.2/maven-wrapper-3.3.2.jar"

if not exist "%WRAPPER_JAR%" (
  echo Downloading Maven Wrapper...
  powershell -NoProfile -Command "& {[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12; Invoke-WebRequest -Uri '%WRAPPER_URL%' -OutFile '%WRAPPER_JAR%' -UseBasicParsing}"
  if errorlevel 1 (
    echo Failed to download Maven Wrapper. Install Maven or check your connection.
    exit /b 1
  )
)

where java >nul 2>nul
if errorlevel 1 (
  echo JAVA_HOME is not set and 'java' is not in PATH.
  exit /b 1
)
java -jar "%WRAPPER_JAR%" %*
endlocal & exit /b %ERRORLEVEL%
