const imageKit = require('@imagekit/nodejs')

const client = new imageKit({
    privateKey:process.env.IMAGEKIT_PRIVATE_KEY
})

const uploadFile = async (file)=>{
    const result = await client.files.upload({
        file,
        fileName:"img"+ Date.now(),
        
    })
    return result
}

module.exports = uploadFile