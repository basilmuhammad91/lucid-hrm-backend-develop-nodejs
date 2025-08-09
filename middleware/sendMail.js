const { transporter } = require("../config/email.config");
const Handlebars = require("handlebars");
const sendMail = (source, data, email) => {
  const template = Handlebars.compile(source);
  const mailOptions = {
    from: process.env.EMAIL,
    to: email,
    subject: data.title,
    html: template(data),
  };
  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      return false;
    } else {
      return true;
    }
  });
};

module.exports = {
  sendMail,
};
