const positionService =require('../services/positionService');

const createPosition = async (req, res) => {
    try {
        const {positionName, positionDescription} = req.body;
        if(typeof positionName !== 'string' || positionName.trim() === ''){
            return res.status(400).json({ error: 'Tên chức vụ không được để trống' });
        }

        const position = await positionService.createPosition({
            positionName,
            positionDescription
        })

        res.status(201).json({
            message: 'Vị trí được tạo thành công',
            data: {
                id: position.id,
                name: position.name,
                description: position.description,
            }
        });

    } catch (error) {
        console.error(error);
        res.status(error.statusCode || 500).json({ message: error.message || 'Lỗi máy chủ' });
    }
    
}

const getAllPositions = async (req, res) => {
    try {
        const positions = await positionService.getAllPositions();
        res.status(200).json({
            message: 'Lấy danh sách chức vụ thành công',
            data: positions.map(position =>{
                return {
                    positionId: position.id,
                    positionName: position.name,
                }
            })
        });
    } catch (error) {
        console.error(error);
        res.status(error.statusCode || 500).json({ message: error.message || 'Lỗi máy chủ' });
    }
}

const getPositionById = async (req, res) => {
    try {
        const positionId = req.params.id;

        const position = await positionService.getPositionById(positionId);

        return res.status(200).json({
            message: 'Lấy thông tin chức vụ thành công',
            data:{
                positionId: position.id,
                positionName: position.name,
                positionDescription: position.description,
            }
        });
    } catch (error) {
        console.error(error);
        res.status(error.statusCode || 500).json({
            message: error.message || 'Lỗi máy chủ'
        });
    }
    
}

const updatePosition = async (req, res) => {
    try {
        const positionId= req.params.id;

        const {positionName, positionDescription} = req.body;

        if(typeof positionName !== 'string' || positionName.trim() === '' ){
            return res.status(400).json({ error: 'Tên chức vụ không được để trống' });
        }

        const position = await positionService.updatePosition(positionId,{positionName,positionDescription})
        
        return res.status(200).json({
            message: "Cập nhật chức vụ thành công",
            data :{
                positionId: position.id,
                positionName: position.name,
                positionDescription: position.description,
                created_at:new Date(position.createdAt).toLocaleString('vi-VN'),
                updated_at:new Date(position.updatedAt).toLocaleString('vi-VN')
            }
        })
    } catch (error) {
        console.error(error);
        return  res.status(error.statusCode || 500).json({
            error: error.message || 'Lỗi máy chủ'
        });
    }
    
}

const deletePosition = async (req, res) =>{
    try {
        
    } catch (error) {
        
    }
}

module.exports={
    createPosition,
    getAllPositions,
    getPositionById,
    updatePosition,
}