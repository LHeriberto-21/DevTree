import { type Request, type Response } from 'express'
import formidable from 'formidable'
import {v4 as uuid} from 'uuid'
import slug from 'slug'
import { User } from "../models/UserModels"
import { checkPassword, hashPassword } from '../Utils/Auth'
import { generateJWT } from '../Utils/JWT'
import cloudinary from '../config/Cloudinary'
import { validationResult } from 'express-validator'

export const createAcount = async (req: Request, res: Response) => {
      try {
            const { email, password} = req.body
            const userExist = await User.findOne({email})
            if(userExist){
                  return res.status(409).json({ error: "El correo ya esta registrado..."})
            }

            const handle = slug(req.body.handle, '')
            const handleExist = await User.findOne({handle})
            if(handleExist){
                  return res.status(409).json({ error: "El usuario ya existe..."})
            }

            const user = new User(req.body)
            user.password = await hashPassword(password)
            user.handle = handle;

            await user.save()
            res.status(201).json({ message: "Usuario creado existosamente."})
      } catch (error: any){
            res.status(500).json({ error: error.message })
      }
}

export const login = async (req: Request, res: Response) => {
      try {
            // manejo de errores
            let errors = validationResult(req)
            if (!errors.isEmpty()) {
                  return res.status(400).json({ errors: errors.array() })
            }

            // si el usuario existe
            const { email, password } = req.body
            const user = await User.findOne({email})
            if(!user){
                  return res.status(404).json({ error: "El usuario no existe"})
            }
      
            // Comprobar el password
            const isPasswordCorrect = await checkPassword(password, user.password);
            if(!isPasswordCorrect){
                  return res.status(404).json({ error: "El password es incorrecto"})
            }
            const token = generateJWT({id: user._id})

            res.status(201).json(token)
      } catch (error: any){
            res.status(501).json({ error: "Ocurrió algún error..."})
      }
}

export const getUser = async (req: Request, res: Response) => {
      res.json(req.user)
}

export const updateProfile = async (req: Request, res: Response) => {
      try{
            const { description, links } = req.body
            
            const handle = slug(req.body.handle, '')
            const handleExist = await User.findOne({handle})
            if(handleExist && handleExist.email !== req.user!.email){
                  const error = new Error('Nombre de usuario no disponible')
                  return res.status(409).json({error: error.message})
            }

            // Actualizar al perfil del usuario
            req.user!.description = description
            req.user!.handle = handle
            req.user!.links = links

            await req.user!.save()
            res.send('Perfil Actualizado Correctamente')

      } catch (e){
            const error = new Error('Ocurrió algun error...')
            return res.status(500).json({ error: error.message})
      }
}

export const uploadeImage = async (req: Request, res: Response) => {

      const form = formidable({
            multiples: false
      })
      try {
            form.parse(req, (error, fields, files ) => {
                  if (files.file && files.file[0]) {
                        cloudinary.uploader.upload(files.file[0].filepath, {public_id: uuid()}, async function(error, result){
                              if(error){
                                    const error = new Error('Hubo un error al subir la imágen...')
                                    return res.status(500).json({ error: error.message })
                              }
                              if(result){
                                    req.user!.image = result.secure_url
                                    await req.user!.save()
                                    res.json({image: result.secure_url})
                              }
                        })
                  }
            })

      } catch (e) {
            const error = new Error('Ocurrió algun error...')
            return res.status(500).json({error: error.message})
      }
}

export const getUserByHandle = async (req: Request, res: Response) => {
      try{
            const { handle } = req.params
            const user = await User.findOne({handle}).select('-_id -__v -email -password')
            if(!user){
                  const error = new Error('El usuario no existe')
                  return res.status(404).json({ error: error.message})
            }
            res.json(user)
      } catch (e) {
            const error = new Error('Ocurrió un error')
            return res.status(500).json({error: error.message})
      }
}

export const searhByHandle = async (req: Request, res: Response) => {
      try {
            const { handle } = req.body
            const userExist = await User.findOne({handle})
            if(userExist){
                  const error = new Error(`${handle} ya esta registrado`)
                  return res.status(409).json({ error: error.message })
            }
            res.send(`${handle} esta disponible :D`)
      } catch (e) {
            const error = new Error('Ocurrió algun error')
            return res.status(501).json({ error: error.message})
      }
}