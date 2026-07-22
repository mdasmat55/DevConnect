import { Connection } from "../models/connection.js";
import { Notification } from "../models/notification.js";
import { User } from "../models/user.js";

export const sendConnectionRequest = async (req, res) => {
  try {
    const sender = req.user.userId;
    const { userId: receiver } = req.params;

    if (sender === receiver) {
      return res.status(400).json({
        success: false,
        message: "You cannot connect with yourself"
      });
    }

    const existingConnection = await Connection.findOne({
      $or: [
        {
          sender,
          receiver
        },
        {
          sender: receiver,
          receiver: sender
        }
      ]
    });

    if (existingConnection) {
      return res.status(400).json({
        success: false,
        message: "Connection request already sent"
      });
    }

    const connection = await Connection.create({
      sender,
      receiver,
      status: "pending"
    });

    const senderUser = await User.findById(sender).select("username");

    await Notification.create({
      sender,
      receiver,
      type: "connection_request",
      message: `${senderUser.username} sent you a connection request.`,
      relatedUser: sender
    });

    return res.status(201).json({
      success: true,
      message: "Connection request sent successfully",
      connection
    });

  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Server Error"
    });
  }
};

export const acceptConnectionRequest = async (req, res) => {
  try {
    const { connectionId } = req.params;

    const userId = req.user.userId;

    const connection = await Connection.findById(connectionId);

    if (!connection) {
      return res.status(404).json({
        success: false,
        message: "Connection request not found"
      });
    }

    if (connection.receiver.toString() !== userId) {
      return res.status(403).json({
        success: false,
        message: "you are not authorized to accept this request"
      });
    }

    if (connection.status === "accepted") {
      return res.status(400).json({
        success: false,
        message: "Connection request is already accepted"
      });
    }

    connection.status = "accepted";

    await connection.save();

    const acceptedByUser = await User.findById(connection.receiver).select("username")

    await Notification.create({
      sender: connection.receiver,
      receiver: connection.sender,
      type: "connection_accepted",
      message: `${acceptedByUser.username} accepted your connection request.`,
      relatedUser: connection.receiver
    });

    return res.status(200).json({
      success: true,
      message: "Connection request accepted successfully"
    });
    
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Server error"
    });
    
  }
};

export const rejectConnectionRequest = async (req, res) => {
  try {
    const { connectionId } = req.params;
    const userId = req.user.userId;

    const connection = await Connection.findById(connectionId);

    if (!connection) {
      return res.status(404).json({
        success: false,
        message: "Connection request not found"
      });
    }

    // Only the receiver can reject the request
    if (connection.receiver.toString() !== userId) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to reject this request"
      });
    }

    // Request already accepted
    if (connection.status === "accepted") {
      return res.status(400).json({
        success: false,
        message: "Connection request has already been accepted"
      });
    }

    // Request already rejected
    if (connection.status === "rejected") {
      return res.status(400).json({
        success: false,
        message: "Connection request has already been rejected"
      });
    }

    // Reject the request
    connection.status = "rejected";

    await connection.save();

    return res.status(200).json({
      success: true,
      message: "Connection request rejected successfully",
      connection
    });

  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Server Error"
    });
  }
};

export const getPendingRequests = async (req, res) => {
  try {
    const userId = req.user.userId;

    const pendingRequests = await Connection.find({
      receiver: userId,
      status: "pending"
    })
      .populate("sender", "username email")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      pendingRequests
    });

  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Server Error"
    });
  }
};

export const getMyConnections = async (req, res) => {
  try {
    const userId = req.user.userId;

    const connections = await Connection.find({
      $or: [
        { sender: userId },
        { receiver: userId }
      ],
      status: "accepted"
    })
      .populate("sender", "username email")
      .populate("receiver", "username email")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      connections
    });

  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Server Error"
    });
  }
};

export const getConnectionStatus = async (req, res) => {
  try {
    const loggedInUser = req.user.userId;
    const { userId } = req.params;

    const connection = await Connection.findOne({
      $or: [
        {
          sender: loggedInUser,
          receiver: userId,
        },
        {
          sender: userId,
          receiver: loggedInUser,
        },
      ],
    });

    if (!connection) {
      return res.status(200).json({
        success: true,
        status: "none",
      });
    }

    if (connection.status === "accepted") {
      return res.status(200).json({
        success: true,
        status: "accepted",
      });
    }

    if (connection.status === "pending") {

      if (connection.sender.toString() === loggedInUser) {
        return res.status(200).json({
          success: true,
          status: "pending",
          direction: "sent",
          connectionId: connection._id,
        });
      }

      return res.status(200).json({
        success: true,
        status: "pending",
        direction: "received",
        connectionId: connection._id,
      });
    }

    return res.status(200).json({
      success: true,
      status: "rejected",
    });

  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};
