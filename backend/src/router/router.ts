import { Router } from 'express';
import { body } from 'express-validator';
import { createAcount, getUser, getUserByHandle, login, searhByHandle, updateProfile, uploadeImage } from '../Handlers';
import { handleInputErrors } from '../Middleware/Validation';
import { authenticate } from '../Middleware/Auth';
const router = Router()

// autenticacion y registro

router.post('/auth/register',
      body('handle').notEmpty().withMessage('el handle no debe de ir vacío'),
      body('name').notEmpty().withMessage('Nombre no valido'),
      body('email').isEmail().withMessage('Email vacio o formato incorrecto'),
      body('password').isLength({min: 8}).withMessage('El passoword debe ser mayor a 8 caracteres'),
      handleInputErrors,
      createAcount
)

router.post('/auth/login', 
      body('email').isEmail().withMessage('Email no valido'),
      body('password').notEmpty().withMessage('El passoword es obligatorio'),
      handleInputErrors,
      login
)

router.get('/user', authenticate, getUser)

router.patch('/user',
      body('handle').notEmpty().withMessage('el handle no debe de ir vacío'),
      handleInputErrors,
      authenticate,
      updateProfile
)

router.post('/user/image',
      authenticate,
      uploadeImage
)

router.get('/:handle',
      getUserByHandle
)

router.post('/search', 
      body('handle').notEmpty().withMessage('El handle no puede ir vacío'),
      handleInputErrors, 
      searhByHandle
)

export default router;


