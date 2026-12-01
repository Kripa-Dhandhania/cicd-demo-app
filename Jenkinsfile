
pipeline {
    agent any

    tools {
        nodejs 'NodeJS-20'
    }

    stages {
        stage('Checkout') {
            steps {
                git branch: 'main',
                    url: 'https://github.com/Kripa-Dhandhania/cicd-demo-app.git'
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'npm install'
            }
        }

        stage('Build') {
            steps {
                sh 'npm run build'
            }
        }

        stage('Test') {
            steps {
                sh 'npm test'
            }
        }

        stage('Deploy') {
            steps {
                withCredentials([
                    string(credentialsId: 'render-deploy-hook',
                    variable: 'RENDER_HOOK')
                ]) {
                    sh 'curl -fsS -X POST "$RENDER_HOOK"'
                }
            }
        }
    }
}
