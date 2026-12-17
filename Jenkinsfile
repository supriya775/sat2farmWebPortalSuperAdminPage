
pipeline {
    agent any

    environment {
        CI = 'true'
        PATH = "/home/user/.nvm/versions/node/v22.23.5/bin:${env.PATH}"
    }

    stages {

        stage('Check Node and npm') {
            steps {
                sh '''
                    echo "Node version:"
                    node --version

                    echo "NPM version:"
                    npm --version

                    echo "Package lock version:"
                    node -p "require('./package-lock.json').lockfileVersion"
                '''
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'npm ci'
            }
        }

        stage('Install Playwright Browsers') {
            steps {
                sh 'npx playwright install chromium'
            }
        }

        stage('Run Playwright Tests') {
            steps {
                sh 'npx playwright test'
            }
        }
    }

    post {
        always {
            archiveArtifacts artifacts: 'test-results/**,playwright-report/**', allowEmptyArchive: true
        }
    }
}
