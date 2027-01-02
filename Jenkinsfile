pipeline {
    agent any
    parameters {
        choice (
            name : 'SELECTED_TAG',
            choices : ['@smoke', '@regression'],
            description : 'Select the tag for which you want to run the tests'  
        )
    }
    //Imp: Use timeout to avoid hanging of the pipeline in case of any issue with the build
    options {
        timeout(time: 10, unit: 'MINUTES')
        disableConcurrentBuilds()
    }
    stages {
        //Run smoke tests only for branches other than main/master and for PRs
        //FEATURE BRANCH PUSHES: Fast Smoke Gate (Unsharded)
        stage('Smoke Tests') {
            when {
                not {
                    anyOf {
                        branch 'main'
                        branch 'master'
                        changeRequest()
                    }
                }
            }
            steps {
                script {
                    sh 'npm ci'
                    sh 'npx playwright install --with-deps chromium'
                    sh 'npx playwright test --grep @smoke'
                }
            }
            post {
                always {
                    junit allowEmptyResults: true, testResults: '**/test-results/*.xml'
                    archiveArtifacts allowEmptyArchive: true, artifacts: 'playwright-report/**, **/test-results/*.xml'
                }
            }
        }
        //Run regression tests for main/master branches and for PRs
        stage('Regression Tests') {
            when {
                anyOf {
                    branch 'main'
                    branch 'master'
                    changeRequest()
                }
            }
            matrix {
                axes {
                    axis {
                        name 'BROWSER'
                        values 'chromium'
                    }
                    axis {
                        name 'ENVIRONMENT'
                        values 'staging'
                    }
                    axis {
                        name 'SHARD_INDEX'
                        values '1', '2'
                    }
                }
        agent any
        stages {
        stage('Run SHARD tests') {
                environment {
                    //A ternary expression (condition ? trueValue : falseValue) always requires a colon and a second value.
                    BASE_URL = "${ENVIRONMENT == 'staging' ? 'http://jupiter.cloud.planittesting.com' : 'http://jupiter.cloud.planittesting.com'}"
                    PLAYWRIGHT_HTML_REPORT = "playwright-report-shard-${SHARD_INDEX}"
                }
            steps {
                    sh 'npm ci'
                    sh "npx playwright install --with-deps ${BROWSER}"
                    sh """
                        npx playwright test \
                            --project=${BROWSER} \
                            --grep @regression \
                            --shard=${SHARD_INDEX}/2
                """
                    }
            post {
                always {
                    junit allowEmptyResults: true, testResults: '**/test-results/*.xml'
                    archiveArtifacts allowEmptyArchive: true, artifacts: 'playwright-report-shard-${SHARD_INDEX}/**, **/test-results/*.xml'
                }
            }
                }
            }
        }
    }
    post {
        always {
                // 1. Parsed Test Results (junit step): 
                // Jenkins reads XML file, extracts pass/fail counts, duration, and stack traces, 
                // and saves them as build metadata. 
                // This powers the Test Result link and the Test Result Trend graph on your job's dashboard
                    junit allowEmptyResults: true, testResults: '**/test-results/*.xml'

                // 2. Archive Playwright HTML report and failure traces/screenshots
                    archiveArtifacts allowEmptyArchive: true, artifacts: 'playwright-report/**, **/test-results/*.xml'
            }
        }
    }
}