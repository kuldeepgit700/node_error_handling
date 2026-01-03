const express = require('express');
const { error } = require('./middleware/errorMiddleware');
const { BadRequestError } = require('./middleware/customHandler');

const app = express();

app.use(express.json());
app.use(express.urlencoded({extended: true}));

const PORT = process.env.PORT || 5000;

app.get('/', (req, res, next) => {
     throw new Error('DB Error!');
    res.status(200).json({message: "this is home route"});
});

const getProducts = async() => {
    throw new Error('DB Error!');
    return [{id: '1', name: 'product 1'}];
}

async function createUSer(name, email, password){
    //DB call
  const error = new Error('Duplicate entry!');
  error.code = '23505';
  throw error;
  return true;
}

app.post('/register', async (req, res, next) => {
  const { name, email, password } = req.body;

  try {
    await createUSer(name, email, password);
    res.json({ message: 'success' });
  } catch (err) {
    if (err.code === '23505') {
        throw new BadRequestError('Email is already taken');
    }
    
    throw err;
  }
});

app.get('/products', async(req, res)=>{
  try{
     const products = await getProducts();
      res.json(products);
  }catch(err){
    
      res.status(500).json({message: err.message});
      return;
  }

})

app.use(error);

// app.use(error);
app.listen(PORT, () => {
    console.log(`server running on port: ${PORT}`);
});