pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                echo 'Checking out SmartStore-Ads'
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'npm ci'
            }
        }

        stage('Run Tests') {
            steps {
                sh 'npm test'
            }
        }

        stage('Build Docker Image') {
            steps {
                sh 'docker build -t smartstore-ads:v1 .'
            }
        }

        stage('Verify Docker Image') {
            steps {
                sh 'docker images smartstore-ads'
            }
        }
    }

    post {
        success {
            echo 'SmartStore-Ads CI pipeline completed!'
        }

        failure {
            echo 'Pipeline failed. Check console output.'
        }
    }
}