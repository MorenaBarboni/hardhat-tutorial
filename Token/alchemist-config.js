module.exports = {
  contractsDir: 'auto',
  testDir: 'auto',
  testingFramework: 'hardhat', // 'hardhat', 'forge', or 'auto'
  testLanguage: 'javascript', // Hardhat: 'javascript'/'typescript'; Forge: 'solidity'
  testingTimeOutInSec: 500,
  hypothesisAttempts: 2,
  fixAttempts: 2,
  mutants:{
    max: 1000,
    status: ['live'],
    contracts: ['any'],
    operators: ['any'],
  },
  llm:{
    provider: "openai",
    model: "gpt-6-luna",
    temperature: 0.5,
    maxCompletionTokens: 6000     
  }
}