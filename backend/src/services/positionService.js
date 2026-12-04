const {Position, Employee}= require('../models/index');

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

const getAllPositions = async () => {
    const positions = await Position.findAll({
        attributes: ['id', 'name'],
        order: [['id', 'ASC']]
    });

    return positions;
}

const getPositionById = async (positionId) => {

    const position = await Position.findByPk(positionId);

    if(!position){
        const error = new Error('Không tìm thấy vị trí');
        error.statusCode = 404;
        throw error;
    }

    return position;
    
}

const updatePosition = async (positionId, positionData) => {
    const { positionName, positionDescription } = positionData;
    
    const position = await Position.findByPk(positionId);

    if(!position){
        const error =new Error("Không tìm thấy chức vụ cần sửa");
        error.statusCode = 404
        throw error
    }

    if(positionName && positionName !== position.name)
    {
         const existingPosition = await Position.findOne({ where: { name: positionName } });
    
        if(existingPosition){
            const error = new Error('Vị trí đã tồn tại');
            error.statusCode = 400;
            throw error;
        }
    }

    position.update({
        name: positionName ?? position.name,
        description: positionDescription ?? position.description
    });

    await position.save();

    return position;
}

const deletePosition = async (positionId) => {
    const position = await Position.findByPk(positionId);

    if(!position){
        const error =new Error("Không tìm thấy chức vụ cần sửa");
        error.statusCode = 404
        throw error
    }

    const employee = await Employee.findOne({where:{
        position_id: positionId
    }}) ;

    if(employee)
    {
        const error = new Error('Không thể xóa chức vụ đang có nhân viên');
        error.statusCode = 409;
        throw error;
    }

    await position.destroy();

    return true;
    
}

module.exports = {
    createPosition,
    getAllPositions,
    getPositionById,
    updatePosition,
    deletePosition,
};