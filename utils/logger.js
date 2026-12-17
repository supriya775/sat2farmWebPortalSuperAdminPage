const winston=require('winston');
const path = require('path');

const logger = winston.createLogger({

    level: 'info',

    format: winston.format.combine(
        winston.format.timestamp({
            format: 'YYYY-MM-DD HH:mm:ss'
        }),

        winston.format.printf(({ timestamp, level, message }) => {
            return `${timestamp} [${level.toUpperCase()}] ${message}`;
        })
    ),

    transports: [

        // Console logs
        new winston.transports.Console(),

        // Save logs in file
        new winston.transports.File({
            filename: path.join(__dirname, '../logs/automation.log')
        }),

        // Separate error logs
        new winston.transports.File({
            filename: path.join(__dirname, '../logs/error.log'),
            level: 'error'
        })
    ]
});

module.exports = logger;
