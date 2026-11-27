
pipeline {
    agent any

    environment {
        APP_NAME = 'gbcam-site'
        IMAGE = 'gbcam-site:v1'
        NAMESPACE = 'default'
    }

    stages {
        stage('1. Recuperer le code') {
            steps {
                echo 'Recuperation du code depuis GitHub'
                git branch: 'main',
                    url: 'https://github.com/TheGhost-Create/gbcam-site.git'
            }
        }

        stage('2. Construire image Docker') {
            steps {
                echo 'Construction de l image Docker'
                sh 'docker build -t ${IMAGE} .'
            }
        }

        stage('3. Verifier Kubernetes') {
            steps {
                echo 'Verification du cluster Kubernetes'
                sh 'kubectl get nodes'
            }
        }

        stage('4. Deployer application') {
            steps {
                echo 'Deploiement de GBCAM'
                sh 'kubectl rollout status deployment/${APP_NAME} -n ${NAMESPACE}'
            }
        }
    }

    post {
        success {
            echo 'Pipeline termine avec succes !'
        }
        failure {
            echo 'Le pipeline a echoue. Consulter les logs.'
        }
    }
}

