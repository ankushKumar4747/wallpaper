
import React, { useState, useCallback, ChangeEvent } from 'react';
import { CATEGORIES } from '../constants';

const UploadIcon = () => (
    <svg className="w-12 h-12 mx-auto text-primary-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M7 16a4 4 0 01-4-4V7a4 4 0 014-4h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a4 4 0 01-4 4H7z"></path>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M14 11h6m-3-3v6"></path>
    </svg>
);


export default function AdminUploadPage() {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [tags, setTags] = useState('');
    const [category, setCategory] = useState(CATEGORIES[0]);
    const [file, setFile] = useState<File | null>(null);
    const [preview, setPreview] = useState<string | null>(null);
    const [isDragging, setIsDragging] = useState(false);

    const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const selectedFile = e.target.files[0];
            setFile(selectedFile);
            setPreview(URL.createObjectURL(selectedFile));
        }
    };
    
    const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            const droppedFile = e.dataTransfer.files[0];
            setFile(droppedFile);
            setPreview(URL.createObjectURL(droppedFile));
        }
    }, []);

    const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
    }, []);
    
    const handleDragEnter = useCallback((e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(true);
    }, []);

    const handleDragLeave = useCallback((e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
    }, []);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!file) {
            alert('Please select an image to upload.');
            return;
        }
        console.log({
            title,
            description,
            tags: tags.split(',').map(tag => tag.trim()),
            category,
            file
        });
        alert('Wallpaper submitted! Check the console for details.');
    };

    return (
        <div>
            <h1 className="text-3xl font-bold mb-2">Upload Your Wallpaper</h1>
            <p className="text-gray-400 mb-8">Share your creation with the world. Please fill out the details below.</p>

            <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                {/* Left Side: Uploader */}
                <div>
                     <div 
                        onDrop={handleDrop}
                        onDragOver={handleDragOver}
                        onDragEnter={handleDragEnter}
                        onDragLeave={handleDragLeave}
                        className={`relative border-2 border-dashed rounded-xl p-8 text-center transition-all duration-300 ${isDragging ? 'border-primary-accent bg-primary-accent/10 shadow-glow-purple' : 'border-gray-600 bg-secondary-dark'}`}>
                        <input type="file" id="file-upload" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" onChange={handleFileChange} accept="image/jpeg, image/png"/>
                        {preview ? (
                             <img src={preview} alt="Image preview" className="mx-auto max-h-64 rounded-lg object-contain" />
                        ) : (
                            <div className="space-y-4">
                                <UploadIcon />
                                <p className="font-semibold text-lg">Drag & Drop your image here</p>
                                <p className="text-gray-400">or click to browse. Supported file types: JPG, PNG. Minimum resolution: 1920x1080.</p>
                            </div>
                        )}
                    </div>
                     <label htmlFor="file-upload" className="mt-4 w-full block text-center cursor-pointer bg-gray-700 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded-lg transition-colors">
                        {file ? `Selected: ${file.name}` : 'Browse Files'}
                     </label>
                </div>

                {/* Right Side: Form */}
                <div className="space-y-6">
                     <div>
                        <label htmlFor="title" className="block text-sm font-medium text-gray-300 mb-2">Title</label>
                        <input type="text" id="title" value={title} onChange={e => setTitle(e.target.value)} required placeholder="e.g., Golden Gate at Sunset" className="w-full bg-secondary-dark border border-gray-600 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary-accent transition-all" />
                    </div>
                    <div>
                        <label htmlFor="description" className="block text-sm font-medium text-gray-300 mb-2">Description</label>
                        <textarea id="description" value={description} onChange={e => setDescription(e.target.value)} rows={4} required placeholder="A brief description of your wallpaper..." className="w-full bg-secondary-dark border border-gray-600 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary-accent transition-all"></textarea>
                    </div>
                    <div>
                        <label htmlFor="tags" className="block text-sm font-medium text-gray-300 mb-2">Tags</label>
                        <input type="text" id="tags" value={tags} onChange={e => setTags(e.target.value)} required placeholder="e.g., bridge, nature, sunset" className="w-full bg-secondary-dark border border-gray-600 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary-accent transition-all" />
                    </div>
                    <div>
                        <label htmlFor="category" className="block text-sm font-medium text-gray-300 mb-2">Category</label>
                        <select id="category" value={category} onChange={e => setCategory(e.target.value)} className="w-full bg-secondary-dark border border-gray-600 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary-accent transition-all">
                            {CATEGORIES.map(cat => (
                                <option key={cat} value={cat}>{cat}</option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <button type="submit" className="w-full bg-primary-accent hover:bg-primary-accent-hover text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 shadow-lg shadow-primary-accent/30 hover:shadow-glow-purple">
                            Upload Wallpaper
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
}
