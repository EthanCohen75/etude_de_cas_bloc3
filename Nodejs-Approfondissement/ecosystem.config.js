module.exports = {
  apps: [
    {
      name: "app",
      script: "./www/app.js",
      instances: 3,
      exxec_mode: "cluster",
      max_memory_restart: "200M",
      error_file: "./logs/app-err.log",
      log_date_format: "YYYY-MM-DD HH:mm :ss",
      env_production: {
        NODE_ENV: "production",
      },
    },
  ],
};
//start:pm2 pour démarrer avec pm2 (voir package.json)