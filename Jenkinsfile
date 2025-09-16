pipeline {
    agent {
        docker {
            // Imagen oficial Cypress con Node + Chrome + Firefox + Edge
            image 'cypress/browsers:node-20.9.0-chrome-118.0.5993.88-1-ff-118.0.2-edge-118.0.2088.46-1'
            args '-u root:root'
        }
    }

    parameters {
        string(name: 'BROWSER', defaultValue: 'chrome', description: 'Navegador: chrome | electron | firefox | edge')
        string(name: 'ENV', defaultValue: 'qa', description: 'Ambiente de pruebas: qa | stage | prod')
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'npm ci'
            }
        }

        stage('Run Cypress Tests') {
            steps {
                sh """
                    npx cypress run \
                        --browser ${params.BROWSER} \
                        --env configFile=${params.ENV} \
                        --reporter junit \
                        --reporter-options 'mochaFile=cypress/results/results-[hash].xml'
                """
            }
        }

        stage('Publish Reports') {
            steps {
                junit 'cypress/results/*.xml'
                publishHTML(target: [
                    allowMissing: true,
                    alwaysLinkToLastBuild: true,
                    keepAll: true,
                    reportDir: 'cypress/reports/html',
                    reportFiles: 'index.html',
                    reportName: 'Cypress Report'
                ])
            }
        }
    }

    post {
        always {
            archiveArtifacts artifacts: 'cypress/screenshots/**, cypress/videos/**', fingerprint: true
        }
        success {
            echo "✅ Pruebas Cypress completadas en ${params.BROWSER} - Ambiente ${params.ENV}"
        }
        failure {
            echo "❌ Fallaron pruebas de Cypress"
        }
    }
}
