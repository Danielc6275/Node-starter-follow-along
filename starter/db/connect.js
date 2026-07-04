const mongoose = require('mongoose')

const connectDB = (url) => {
    mongoose
        .connect(url)
        .then(() => console.log('CONNECTED TO THE DB...'))
        .catch((err) => console.log(err))
}
// In older versions of mongoose we had to use the following options in the connect method:
// useNewUrlParser: true,
// useCreateIndex: true,
// useFindAndModify: false,
// useUnifiedTopology: true

module.exports = connectDB