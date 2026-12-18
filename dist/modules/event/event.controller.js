import { deleteeventService, Eventcreate, geteventservice, geteventserviceid, updateeventservice, } from "./event.service.js";
export const eventControll = async (req, res, next) => {
    const organizer_id = res.locals.user.id;
    try {
        const result = await Eventcreate(req.body, organizer_id);
        console.log("event", result);
        res.status(201).json({
            success: true,
            message: "Event created successfully ",
            data: result,
        });
    }
    catch (error) {
        next(error);
    }
};
export const geteventcontroll = async (req, res, next) => {
    try {
        const result = await geteventservice();
        res.status(200).json({
            success: true,
            message: "Events retrieved successfully",
            data: result,
        });
    }
    catch (error) {
        next(error);
    }
};
export const geteventcontrollid = async (req, res, next) => {
    const Id = Number(req.params.id);
    try {
        const result = await geteventserviceid(Id);
        if (!result) {
            return res.status(404).json({
                success: false,
                message: "Event not found",
            });
        }
        res.status(200).json({
            success: true,
            message: "Events retrieved successfully",
            data: result,
        });
    }
    catch (error) {
        next(error);
    }
};
export const updateeventcontrol = async (req, res, next) => {
    try {
        const Id = Number(req.params.id);
        const organizer_id = Number(res.locals.user.id);
        const body = await req.body;
        const data = await updateeventservice(Id, body, organizer_id);
        res.status(200).json({
            success: true,
            message: "Event updated successfully",
            data: data,
        });
    }
    catch (error) {
        next(error);
    }
};
export const deleteeventcontroller = async (req, res, next) => {
    try {
        const id = Number(req.params.id);
        const organizer_id = Number(res.locals.user.id);
        const data = await deleteeventService(id, organizer_id);
        console.log("data", data);
        res.status(200).json({
            success: true,
            message: "Event deleted successfully",
            data: null,
        });
    }
    catch (error) {
        if (error.message === "NOT_EVENT_OWNER") {
            return res.status(403).json({
                success: false,
                message: "You are not allowed to modify this event",
            });
        }
        return next(error);
    }
};
//# sourceMappingURL=event.controller.js.map