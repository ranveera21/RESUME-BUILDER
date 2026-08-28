import { Loader2, Plus, Sparkles, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { useSelector } from 'react-redux'
import toast from 'react-hot-toast';
import api from  '../configs/api'

const ProjectForm = ({ data, onChange }) => {

const { token } = useSelector(state => state.auth)
const [generatingIndex, setGeneratingIndex] = useState(-1)

const addProject = () => {
    const newProject = {
        name: "",
        type: "",
        description: "",
    };
    onChange([...data, newProject])
}

const removeProject = (index) =>{
    const updated = data.filter((_, i)=> i !== index);
    onChange(updated)
}

const updateProject = (index, field, value) =>{
    const updated = [...data];
    updated[index] = {...updated[index], [field]: value}
    onChange(updated)
}

const enhanceDescription = async (index) => {
    const project = data[index]
    setGeneratingIndex(index)

    try {
        const prompt = `Enhance this project description for a resume. Project name: ${project.name || 'Not provided'}. Project type: ${project.type || 'Not provided'}. Description: ${project.description}`
        const { data: responseData } = await api.post('/api/ai/enhance-job-desc',
            { userContent: prompt },
            { headers: { Authorization: token } }
        )
        updateProject(index, 'description', responseData.enhancedContent)
    } catch (error) {
        toast.error(error.message)
    } finally {
        setGeneratingIndex(-1)
    }
}
 
  return (
       <div>
        <div className='flex items-center justify-between'>
            <div>
                <h3 className='flex items-center gap-2 text-1g font-semibold text-gray-900'> Projects </h3>
                <p className='text-sm text-gray-500'>Add your Projects</p>
            </div>
            <button onClick={addProject} className='flex items-center gap-2 px-3 py-1 text-sm bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors'>
                <Plus className="size-4"/>
                Add Project
            </button>
        </div>

        <div className='space-y-4 mt-6'>
            {data.map((project, index)=>(
                <div key={index} className="p-4 border border-gray-200 rounded-lg space-y-3">
                    <div className='flex justify-between items-start'>
                        <h4>Project #{index + 1}</h4>
                        <button onClick={()=> removeProject(index)} className='text-red-500 hover:text-red-700 transition-colors'>
                            <Trash2 className="size-4"/>
                        </button>
                    </div>

                    <div className='grid gap-3'>
                        <input value={project.name || ""} onChange={(e) =>updateProject (index, "name", e.target.value)} type="text" placeholder="Project Name" className="px-3 py-2 text-sm rounded-lg"/>
                        <input value={project.type || ""} onChange={(e) =>updateProject (index, "type", e.target.value)} type="text" placeholder="Project Type" className="px-3 py-2 text-sm rounded-lg"/>
                        <div className="space-y-2">
                            <div className='flex items-center justify-between'>
                                <label className='text-sm font-medium text-gray-700'>Describe your project...</label>
                                <button onClick={() => enhanceDescription(index)} disabled={generatingIndex === index || !project.description?.trim()} className='flex items-center gap-1 px-2 py-1 text-xs bg-purple-100 text-purple-700 rounded hover:bg-purple-200 transition-colors disabled:opacity-50'>
                                    {generatingIndex === index ? ( <Loader2 className="w-3 h-3 animate-spin"/> ) : ( <Sparkles className='w-3 h-3'/> )}
                                    Enhance with AI
                                </button>
                            </div>
                        <textarea rows={4} value={project.description || ""} onChange={(e) =>updateProject (index, "description", e.target.value)} placeholder="Describe your project..." className="w-full px-3 py-2 text-sm rounded-lg resize-none"/>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    </div> 
  );
};

export default ProjectForm;