# HardHat Tutorial

## Token Project Structure

* `./contracts`: Default Contract Folder used by HardHat;
    * `Token.sol`: Smart Contract Under Test (SCUT)
* `./test`: Default Test Folder used by HardHat;
    * `Token.js`: Test File
* `./testSuites`: 
    * `Initial.js`: Initial black-box test suite satisfying all project requirements;
    * `FullCoverage.js`: Test suite enhanced using coverage information (it reaches full statement and branch coverage);
    * `FullMutationScore.js`: Test suite enhanced using live sumo mutants (it reaches full mutation score);   
* `package.json`: Node project metadata;
* `hardhat-config.js`: HardHat configuration file;
* `sumo-config.js`: SuMo configuration file;

## Installing Dependencies
Install the dependencies with `npm install`.

## Compiling the Smart Contract
Compile the contract with `npx hardhat compile`

* You will find the compilation artifacts in `./artifacts`

## Testing the Smart Contract
Run the test suite with `npx hardhat test`

## Coverage Analysis
To check code coverage you can use hardhat:
* Check code coverage with `npx hardhat coverage`
* You can inspect the coverage report (`coverage/index.html`) with the `live-server` extension for VSCode

## Running Mutation Testing
After installing SuMo, you can:
* Check enabled operators with `npx sumo list`
* Generate mutations with `npx sumo lookup`
* Run mutation testing with `npx sumo test`



