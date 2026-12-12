import express from 'express';

const app = express();

const PORT = process.env.PORT || 3001;

app.get('/health', (req, res) => {
  res.status(200).send('OK');
});

app.get('/', (req, res) => {
  res.status(200).send('cicd_pipeline_03 is successfully deployed on AWS EC2 instance using GitHub Actions and CodePipeline');
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
