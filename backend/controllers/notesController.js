import notesModel from "../models/notesModel.js";

export async function getAllNotes(req, res) {
    try {
        const notes = await notesModel.find().sort({createdAt: -1});
        res.status(200).json(notes)
    } catch (error) {
        console.error("Error in getAllNotes")
        res.status(500).json({message: "Internal server error"})
    }
};

export async function getNotesById(req, res) {
    try {
        const notesById = await notesModel.findById(req.params.id)
        if(!notesById) return res.status(404).json("Notes not found")
        res.status(200).json({notesById : notesById})
    } catch (error) {
        console.error("Error in createNotes")
        res.status(500).json({message: "Internal server error"})
    }

}

export async function createNotes(req, res) {
    try {
        const { title, description} = req.body
        const newNote = new notesModel({title, description})

        await newNote.save()
        res.status(200).json({newNote: newNote})

    } catch (error) {
        console.error("Error in createNotes")
        res.status(500).json({message: "Internal server error"})
    }
};

export async function updateNotes(req, res) {
    try {
        const {title, description} = req.body
        const updatedNote = await notesModel.findByIdAndUpdate(req.params.id, 
                                            {title, description},
                                            {new: true})

        if(!updatedNote) return res.status(404).json({message: "Note not found"})
        res.status(200).json({updatedNote: updatedNote})

    } catch (error) {
        console.error("Error in updateNotes")
        res.status(500).json({message: "Internal server error"})
    }
}

export async function deleteNotes(req, res) {
    try {
        const deletedNotes = await notesModel.findByIdAndDelete(req.params.id)
        if(!deletedNotes) return res.status(404).json("Notes not found")
        res.status(200).json({deletedNotes: deletedNotes})
    } catch (error) {
        console.error("Error in deleteNotes")
        res.status(500).json({message: "Internal server error"})
    }
}