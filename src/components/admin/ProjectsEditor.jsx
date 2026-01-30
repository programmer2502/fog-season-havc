import React from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { useData } from '../../context/DataContext';
import { Save, Plus, Trash2, GripVertical, Image as ImageIcon } from 'lucide-react';
import { toast } from 'react-toastify';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';

const ProjectsEditor = () => {
    const { data, updateSection } = useData();
    const { register, control, handleSubmit, move } = useForm({
        defaultValues: { projects: data.projects }
    });

    const { fields, append, remove, move: moveField } = useFieldArray({
        control,
        name: "projects"
    });

    const onDragEnd = (result) => {
        if (!result.destination) return;
        moveField(result.source.index, result.destination.index);
    };

    const onSubmit = (formData) => {
        // Convert tags from string to array if needed
        const processedProjects = formData.projects.map(p => {
            let tags = p.tags;
            if (typeof tags === 'string') {
                tags = tags.split(',').map(t => t.trim()).filter(Boolean);
            }
            return { ...p, tags };
        });

        updateSection('projects', processedProjects);
        toast.success("Projects updated successfully!");
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="flex justify-between items-center mb-6">
                <h3 className="font-semibold text-white">Manage Projects</h3>
                <button
                    type="button"
                    onClick={() => append({
                        id: Date.now(),
                        title: "New Project",
                        description: "Description",
                        image: "https://images.unsplash.com/photo-1557821552-17105176677c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
                        tags: ["React", "CSS"],
                        github: "#",
                        demo: "#",
                        category: "Web"
                    })}
                    className="text-sm flex items-center space-x-1 text-primary hover:text-white transition-colors"
                >
                    <Plus size={16} />
                    <span>Add Project</span>
                </button>
            </div>

            <DragDropContext onDragEnd={onDragEnd}>
                <Droppable droppableId="projects">
                    {(provided) => (
                        <div {...provided.droppableProps} ref={provided.innerRef} className="space-y-6">
                            {fields.map((field, index) => (
                                <Draggable key={field.id} draggableId={field.id.toString()} index={index}>
                                    {(provided) => (
                                        <div
                                            ref={provided.innerRef}
                                            {...provided.draggableProps}
                                            className="bg-white/5 p-6 rounded-lg border border-white/5 flex gap-4 items-start group"
                                        >
                                            <div {...provided.dragHandleProps} className="pt-2 text-gray-500 cursor-move hover:text-white">
                                                <GripVertical size={20} />
                                            </div>

                                            <div className="flex-1 space-y-4">
                                                <div className="grid md:grid-cols-2 gap-4">
                                                    <div className="space-y-2">
                                                        <label className="text-xs text-gray-400">Title</label>
                                                        <input {...register(`projects.${index}.title`)} className="w-full bg-black/40 border border-white/10 rounded p-2 text-white" />
                                                    </div>
                                                    <div className="space-y-2">
                                                        <label className="text-xs text-gray-400">Category</label>
                                                        <input {...register(`projects.${index}.category`)} className="w-full bg-black/40 border border-white/10 rounded p-2 text-white" placeholder="e.g. Web, Mobile" />
                                                    </div>
                                                </div>

                                                <div className="space-y-2">
                                                    <label className="text-xs text-gray-400">Image URL</label>
                                                    <div className="flex gap-2">
                                                        <input {...register(`projects.${index}.image`)} className="w-full bg-black/40 border border-white/10 rounded p-2 text-white" placeholder="https://..." />
                                                        <div className="w-10 h-10 rounded overflow-hidden bg-black/50 border border-white/10 flex-shrink-0 flex items-center justify-center">
                                                            <ImageIcon size={16} className="text-gray-500" />
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="space-y-2">
                                                    <label className="text-xs text-gray-400">Description</label>
                                                    <textarea {...register(`projects.${index}.description`)} rows="2" className="w-full bg-black/40 border border-white/10 rounded p-2 text-white resize-none" />
                                                </div>

                                                <div className="space-y-2">
                                                    <label className="text-xs text-gray-400">Tags (comma separated)</label>
                                                    <input
                                                        {...register(`projects.${index}.tags`)}
                                                        className="w-full bg-black/40 border border-white/10 rounded p-2 text-white"
                                                        placeholder="React, CSS, Node.js"
                                                    />
                                                </div>

                                                <div className="grid grid-cols-2 gap-4">
                                                    <input {...register(`projects.${index}.github`)} placeholder="GitHub URL" className="w-full bg-black/40 border border-white/10 rounded p-2 text-white text-sm" />
                                                    <input {...register(`projects.${index}.demo`)} placeholder="Demo URL" className="w-full bg-black/40 border border-white/10 rounded p-2 text-white text-sm" />
                                                </div>
                                            </div>

                                            <button
                                                type="button"
                                                onClick={() => remove(index)}
                                                className="text-red-500 hover:text-red-400 p-2"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    )}
                                </Draggable>
                            ))}
                            {provided.placeholder}
                        </div>
                    )}
                </Droppable>
            </DragDropContext>

            <div className="pt-6">
                <button type="submit" className="px-8 py-3 bg-gradient-to-r from-primary to-secondary text-white font-bold rounded-lg hover:shadow-lg hover:shadow-primary/25 transition-all transform hover:-translate-y-1 flex items-center space-x-2">
                    <Save size={18} />
                    <span>Save Changes</span>
                </button>
            </div>
        </form>
    );
};

export default ProjectsEditor;
