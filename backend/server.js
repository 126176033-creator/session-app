const express = require('express');
const session = require('express-session');
const cors = require('cors');

const app = express();

app.use(cors({
  origin: 'http://localhost:3000', 
  credentials: true
}));

app.use(express.json());

app.use(
  session({
    secret: 'mySecretKey',
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false }
  })
);

app.get('/', (req, res) => {
  res.send('Server running');
});

app.post('/login', (req, res) => {
  const { username } = req.body;

  req.session.user = username;   
  res.json({ message: 'Session created', user: username });
});

app.get('/session', (req, res) => {
  if (req.session.user) {
    res.json({ loggedIn: true, user: req.session.user });
  } else {
    res.json({ loggedIn: false });
  }
});

app.post('/logout', (req, res) => {
  req.session.destroy(err => {
    if (err) {
      return res.status(500).json({ message: 'Logout failed' });
    }
    res.clearCookie('connect.sid'); 
    res.json({ message: 'Session destroyed' });
  });
});

app.listen(8080, () => {
  console.log('Session Created at http://localhost:8080');
});
