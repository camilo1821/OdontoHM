var usuariosModel = require('../modelos/usuariosModel').usuariosModel;
var imagesController = {}

imagesController.Avatar = function(req,res){
    var post = {
        _id:req.session._id
    }

    if(!post._id){
        return res.json({state:false, mensaje:"el campo _id es obligatorio"})
    }

    var upload = multer({
        storage: multer.memoryStorage(),
        limits: { fileSize: 5 * 1024 * 1024 },
        fileFilter: function(req,file,cb){
            var tiposPermitidos = ['image/png','image/jpeg','image/gif','image/webp']

            if(tiposPermitidos.indexOf(file.mimetype) == -1){
                return cb(new Error("Extensión de archivo no válida"))
            }
            cb(null,true)
        }
    }).single('image')

    upload(req,res, function(err){
        if(err){
            return res.json({
                state:false,
                mensaje: err.code == 'LIMIT_FILE_SIZE'
                    ? "La imagen no puede superar 5 MB"
                    : "Extensión de archivo no válida"
            })
        }

        if(!req.file){
            return res.json({state:false, mensaje:"No se recibió ninguna imagen"})
        }

        var imagen = "data:" + req.file.mimetype + ";base64," + req.file.buffer.toString("base64")

        usuariosModel.update({_id:post._id, imagen:imagen}, function(respuesta){
            if(!respuesta.state){
                return res.json(respuesta)
            }

            res.json({state:true, mensaje:"Foto actualizada correctamente", imagen:imagen})
        })
    })
}

module.exports.imagesController = imagesController;