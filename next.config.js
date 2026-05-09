const {PHASE_DEVELOPMENT_SERVER} = require('next/constants')

module.exports = (phase) => {
    if(phase === PHASE_DEVELOPMENT_SERVER){
        return {
            env:{
                mongodb_username: "tanya",
                mongodb_password: "tanya",
                mongodb_clustername:"cluster0",
                mongodb_appname: "Cluster0"
            }
           }
    }

    return {
        env:{
            mongodb_username: "tanya",
            mongodb_password: "tanya",
            mongodb_clustername:"cluster0",
            mongodb_appname: "Cluster0"
        }
    }
   
}