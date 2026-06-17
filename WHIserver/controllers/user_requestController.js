const User_RequestDal=require("../dal/user_requestDal");
const UserDal = require("../dal/userDal");
const User_Request = require("../models/user_request");
const sendEmail=require('../email')
const REQUEST_STATUS = require('../constants/requestStatus');

const formatDateTime = (date = new Date()) => {
    const pad = (value) => String(value).padStart(2, '0');
    const year = date.getFullYear();
    const month = pad(date.getMonth() + 1);
    const day = pad(date.getDate());
    const hours = pad(date.getHours());
    const minutes = pad(date.getMinutes());

    return `${year}-${month}-${day} ${hours}:${minutes}`;
}

// @desc Get all articls
// @route GET /aricle
// @access Private

class User_RequestController{

getAllUser_Requests = async (req, res) => {
    const user_requests = await User_RequestDal.getAllUser_RequestsDal();
    console.log(user_requests)
    // If no notes
    if (!user_requests?.length) {
        return res.status(400).json({ message: 'No user_requests found' })
    }

    return res.json(user_requests);

}


getUser_RequestsById = async (req, res) => {
    const iduser_request = req.params.id;
    const user_request = await User_RequestDal.getUser_RequestsByIdDal(iduser_request);

    if (!user_request) {
        return res.status(404).json({ message: 'No user_requests found' })
    }

    const plainRequest = user_request.get ? user_request.get({ plain: true }) : user_request;
    const user = await UserDal.getUserByIdDal(plainRequest.iduser);

    return res.json({
        ...plainRequest,
        email: user?.email || null,
        userName: user?.firstName || null,
    });
}

addNewUser_Request = async (req, res) => {
    const { subject, request } = req.body
    const date = formatDateTime();
    const response = "";
    const status = REQUEST_STATUS.PENDING;
    const iduser = req.user.iduser;

    const user_request = await User_RequestDal.addNewUser_RequestDal({ subject, request, response, date, status, iduser })
    if (user_request) {
        return res.status(201).json({ message: 'New user_request created' })
    } else {
        return res.status(400).json({
            message: 'Invalid user_request data received'
        })
    }

}
getAllUser_RequestsByStatus=async(req,res)=>{
    const status = decodeURIComponent(req.params.status || '');
    const user_requestsByStatus = await User_RequestDal.getAllUser_RequestsByStatusDal(status);

    if (!user_requestsByStatus?.length) {
        return res.status(400).json({ message: 'No user_requestsByStatus found' })
    }

    return res.json(user_requestsByStatus);
}

updateUser_RequestStatus = async (req, res) => {
    const { iduser_request } = req.params;
    const { status } = req.body;

    if (!iduser_request || !status) {
        return res.status(400).json({ message: 'Status and request ID are required' });
    }

    const user_request = await User_RequestDal.updateUser_RequestByIdDal({ status }, iduser_request);

    if (!user_request) {
        return res.status(400).json({ message: 'user_request not found' });
    }

    return res.status(200).json({ message: 'Status updated' });
}

getUser_RequestsByUserIdAndSort=async(req,res)=>{
    const iduser=req.user.iduser;
    const sortOrder=req.params.sortOrder;
    //const sortOrder="asc";//new//?????here to????
    console.log(iduser)
    const user_requests=await User_RequestDal.getUser_RequestsByUserIdAndSortDal(iduser,sortOrder);
    if(!user_requests.length){
        return res.status(400).json({messege:'no user_requests found'})
    }
    return res.json(user_requests);
}

updateUser_RequestById = async (req, res) => {
    const { iduser_request, subject, request, response, iduser, email } = req.body;

    if (!iduser_request) {
        return res.status(400).json({ message: 'Request ID is required' });
    }

    if (!response?.trim()) {
        return res.status(400).json({ message: 'Response text is required' });
    }

    const existing = await User_RequestDal.getUser_RequestsByIdDal(iduser_request);
    if (!existing) {
        return res.status(404).json({ message: 'user_request not found' });
    }

    const plainExisting = existing.get ? existing.get({ plain: true }) : existing;
    const resolvedSubject = subject || plainExisting.subject;
    const resolvedRequest = request || plainExisting.request;
    const resolvedUserId = iduser || plainExisting.iduser;

    let UsersEmail = email;
    if (!UsersEmail && resolvedUserId) {
        const user = await UserDal.getUserByIdDal(resolvedUserId);
        UsersEmail = user?.email;
    }

    const date = formatDateTime();
    const status = REQUEST_STATUS.COMPLETED;

    if (UsersEmail) {
        sendEmailToUser(UsersEmail, iduser_request, resolvedSubject, resolvedRequest, response, date, status, resolvedUserId);
    }

    const user_request = await User_RequestDal.updateUser_RequestByIdDal(
        {
            subject: resolvedSubject,
            request: resolvedRequest,
            response,
            date,
            status,
            iduser: resolvedUserId,
        },
        iduser_request
    );

    if (!user_request) {
        return res.status(400).json({ message: 'user_request not found' });
    }

    return res.status(200).json({
        message: 'Response sent successfully',
        iduser_request,
        status,
    });
}


deleteUser_RequestById = async (req, res) => {
    const { iduser_request } = req.body
    // Confirm data
    if (!iduser_request) {
        return res.status(400).json({ message: 'article ID required' })
    }
    await User_RequestDal.deleteUser_RequestByIdDal(iduser_request);
    return res.json(`user_request with ID ${iduser_request} deleted`)
}

}

///function
const sendEmailToUser = async (UsersEmail, iduser_request, subject, request, response, date, status) => {
    return sendEmail(UsersEmail, iduser_request, subject, request, response, date, status);
};

 const user_requestController=new User_RequestController();
 module.exports= user_requestController;