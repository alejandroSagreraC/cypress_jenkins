const { defineConfig } = require('cypress')
const fs = require('fs')

// función que carga el archivo de configuración correcto
function getConfigurationByFile(file) {
  const pathToConfigFile = `cypress/config/${file}.json`

  if (!fs.existsSync(pathToConfigFile)) {
    throw new Error(`⚠️ Config file not found: ${pathToConfigFile}`)
  }

  return JSON.parse(fs.readFileSync(pathToConfigFile))
}

module.exports = defineConfig({
  reporter: 'mochawesome',
  reporterOptions: {
    reportDir: 'cypress/reports/html',
    overwrite: true,
    html: true,
    json: false
  },

  e2e: {
        baseUrl: "https://automationexercise.com",
    //testIsolation:true,
    excludeSpecPattern: ["**/1-getting-started", "**/2-advanced-examples"],
    specPattern: "cypress/e2e/**/*.{js,jsx,ts,tsx}",
    setupNodeEvents(on, config) {
      // lee el parámetro que enviamos desde Jenkins (--env configFile=qa)
      const file = config.env.configFile || 'qa'
      return { ...config, ...getConfigurationByFile(file) }
    },
  },
})
