
pipeline {
    agent any

    environment {
        CI = 'true'
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        // ADD THIS STAGE HERE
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

        // Existing stage
        stage('Install Dependencies') {
            steps {
                sh 'npm ci'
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
