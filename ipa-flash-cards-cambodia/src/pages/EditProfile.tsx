import React, { useState, useRef } from 'react';
import { useStore, UserProfile } from '../store/useStore';
import { Camera, ChevronLeft, Save } from 'lucide-react';

interface EditProfileProps {
  onSave: () => void;
  onCancel?: () => void;
}

const AVATAR_OPTIONS = ['🧑‍🎓', '👩‍🎓', '👨‍🎓', '👦', '👧', '👨', '👩', '😎', '🤓', '🦁', '🐯', '🦊', '🐱', '🐶'];

export const EditProfile: React.FC<EditProfileProps> = ({ onSave, onCancel }) => {
  const { profile, updateProfile } = useStore();
  
  const [name, setName] = useState(profile?.name || '');
  const [gender, setGender] = useState(profile?.gender || '');
  const [dob, setDob] = useState(profile?.dob || '');
  const [grade, setGrade] = useState(profile?.grade || '');
  const [school, setSchool] = useState(profile?.school || '');
  const [province, setProvince] = useState(profile?.province || '');
  
  const [avatar, setAvatar] = useState(profile?.avatar || '🧑‍🎓');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSave = () => {
    updateProfile({
      name,
      gender,
      dob,
      grade,
      school,
      province,
      avatar,
    });
    onSave();
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
         setAvatar(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const isImageAvatar = avatar && avatar.startsWith('data:image');

  return (
    <div className="flex flex-col gap-6 pb-24 px-4 pt-10 dark:bg-gray-900 min-h-screen">
      <div className="flex items-center gap-4 text-duo-text dark:text-white pb-2 mb-4 border-b-2 border-gray-200 dark:border-gray-800">
        {onCancel && (
            <button onClick={onCancel} className="p-2 -ml-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition">
                <ChevronLeft size={24} />
            </button>
        )}
        <h1 className="text-2xl font-black">{profile ? 'Edit Profile' : 'Setup Profile'}</h1>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-sm border-2 border-gray-200 dark:border-gray-700 mx-auto w-full max-w-sm flex flex-col items-center">
         
         {/* Avatar Selection */}
         <div className="relative mb-6">
            <div className="w-28 h-28 bg-gray-100 dark:bg-gray-700 rounded-full flex flex-col items-center justify-center text-5xl border-4 border-duo-blue overflow-hidden shadow-sm">
                {isImageAvatar ? (
                    <img src={avatar} alt="Avatar" className="w-full h-full object-cover" />
                ) : (
                    avatar
                )}
            </div>
            <button 
               onClick={() => fileInputRef.current?.click()}
               className="absolute bottom-0 right-0 p-2 bg-duo-blue text-white rounded-full border-2 border-white dark:border-gray-800 shadow-md hover:scale-105 transition"
            >
               <Camera size={18} />
            </button>
            <input 
              type="file" 
              accept="image/*" 
              className="hidden" 
              ref={fileInputRef} 
              onChange={handleFileUpload} 
            />
         </div>

         {!isImageAvatar && (
            <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
               {AVATAR_OPTIONS.slice(0, 10).map((opt) => (
                  <button
                    key={opt}
                    onClick={() => setAvatar(opt)}
                    className={`w-10 h-10 flex items-center justify-center text-xl rounded-full border-2 transition-transform ${avatar === opt ? 'border-duo-blue bg-duo-blue/10 scale-110' : 'border-transparent hover:bg-gray-100 dark:hover:bg-gray-700'}`}
                  >
                     {opt}
                  </button>
               ))}
            </div>
         )}

         {/* Form Fields */}
         <div className="w-full flex flex-col gap-4">
            <InputField label="Name" placeholder="Your name" value={name} onChange={setName} />
            
            <div className="flex gap-4">
               <div className="flex-1">
                 <label className="text-xs font-black text-gray-400 dark:text-gray-500 uppercase tracking-wider pl-4 mb-1 block">Gender</label>
                 <select 
                   value={gender} 
                   onChange={(e) => setGender(e.target.value)}
                   className="w-full bg-gray-50 dark:bg-gray-700/50 border-2 border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 text-duo-text dark:text-white font-bold outline-none focus:border-duo-blue transition"
                 >
                   <option value="">Select</option>
                   <option value="Male">Male</option>
                   <option value="Female">Female</option>
                   <option value="Other">Other</option>
                 </select>
               </div>
               <div className="flex-1">
                 <InputField label="Birth Date" placeholder="YYYY-MM-DD" type="date" value={dob} onChange={setDob} />
               </div>
            </div>

            <InputField label="Grade" placeholder="e.g. Grade 10" value={grade} onChange={setGrade} />
            <InputField label="School Name" placeholder="Your school" value={school} onChange={setSchool} />
            <InputField label="Province" placeholder="e.g. Phnom Penh" value={province} onChange={setProvince} />
         </div>

         <button
           onClick={handleSave}
           disabled={!name}
           className="w-full bg-duo-green border-b-4 border-duo-green-dark text-white font-black text-lg py-4 rounded-xl active:mt-1 active:border-b-0 transition-all uppercase tracking-widest mt-8 flex items-center justify-center gap-2 disabled:opacity-50 disabled:active:mt-0 disabled:active:border-b-4"
         >
           <Save size={20} />
           {profile ? 'Save Changes' : 'Continue to App'}
         </button>
      </div>
    </div>
  );
};

const InputField = ({ label, placeholder, value, onChange, type = "text" }: any) => (
  <div>
    <label className="text-xs font-black text-gray-400 dark:text-gray-500 uppercase tracking-wider pl-4 mb-1 block">{label}</label>
    <input 
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full bg-gray-50 dark:bg-gray-700/50 border-2 border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 text-duo-text dark:text-white font-bold outline-none focus:border-duo-blue transition placeholder:text-gray-300 dark:placeholder:text-gray-600"
    />
  </div>
);
