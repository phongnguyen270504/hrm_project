const {Position}= require('../models/index');

const createPosition = async (positionData) => {
    const {positionName, positionDescription} = positionData;

    const existingPosition = await Position.findOne({ where: { name: positionName } });
    
    if(existingPosition){
        const error = new Error('Vị trí đã tồn tại');
        error.statusCode = 400;
        throw error;
    }

    const position = await Position.create(
        {
            name: positionName,
            description: positionDescription,
        }
    );

    return position;
}

module.exports = {
    createPosition,
};