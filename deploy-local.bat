@echo off
echo Deploying contract to local Hardhat network...
echo.
echo Make sure the local blockchain is running first!
echo.
echo Deploying contract...
npx hardhat run scripts/deploy.js --network localhost
echo.
echo Contract deployed! Update the CONTRACT_ADDRESS in your frontend files.
echo.
pause
