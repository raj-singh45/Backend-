
interface ENV {
    MONGO_URL :string, 
    REDIS_URL : string,
}

 function requireENV(key:string):string|never{
    if(process.env[key]){
        return process.env[key]
    }
    else {
        throw new Error(`Environment variable ${key} is required but not set `)
    }
 }

const ENV :Readonly<ENV> = {
    MONGO_URL : requireENV("MONGO_URL"),
    REDIS_URL : requireENV("REDIS_URL")
}   


export default ENV  