
import {
  useCallback,
  useEffect,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";

import { Link } from "react-router-dom";

import {
  User,
  Briefcase,
  MapPin,
  Save,
  RefreshCw,
  ArrowLeft,
  Mail,
  Phone,
  Globe,
  GraduationCap,
  Building2,
  Camera,
  Upload,
  X,
  Plus,
  FileText,
  Download,
} from "lucide-react";

import { toast } from "sonner";

import Navbar from "../../components/layout/Navbar";

import {
  getMyProfile,
  updateMyProfile,
  uploadProfilePhoto,
  uploadMyResume,
  type JobSeekerProfile,
  type RecruiterProfile,
} from "../../services/profile.service";

import api from "../../services/api";

type UserRole = "job-seeker" | "recruiter" | "admin";

interface StoredUser {
  id: string;
  fullName: string;
  email: string;
  role: UserRole;
}

interface EducationItem {
  degree: string;
  institution: string;
  year: string;
}

interface ExperienceItem {
  company: string;
  role: string;
  duration: string;
  description: string;
}

interface ProfileForm {
  phone: string;
  location: string;
  profileImage: string;
  headline: string;
  bio: string;
  skills: string;
  education: EducationItem[];
  experience: ExperienceItem[];
  designation: string;
  companyName: string;
  companyWebsite: string;
  companyDescription: string;
  companySize: string;
  industry: string;
}

const createInitialForm = (): ProfileForm => ({
  phone: "",
  location: "",
  profileImage: "",
  headline: "",
  bio: "",
  skills: "",
  education: [
    {
      degree: "",
      institution: "",
      year: "",
    },
  ],
  experience: [
    {
      company: "",
      role: "",
      duration: "",
      description: "",
    },
  ],
  designation: "",
  companyName: "",
  companyWebsite: "",
  companyDescription: "",
  companySize: "",
  industry: "",
});

const Profile = () => {
  const storedUser =
    localStorage.getItem("user") ||
    sessionStorage.getItem("user");

  let user: StoredUser | null = null;

  try {
    user = storedUser
      ? (JSON.parse(storedUser) as StoredUser)
      : null;
  } catch {
    user = null;
  }

  const isJobSeeker = user?.role === "job-seeker";
  const isRecruiter = user?.role === "recruiter";

  const [form, setForm] = useState<ProfileForm>(
    createInitialForm
  );

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Profile photo
  const [selectedPhoto, setSelectedPhoto] =
    useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState("");
  const [uploadingPhoto, setUploadingPhoto] = useState(false);

  // Resume
  const [selectedResume, setSelectedResume] =
    useState<File | null>(null);
  const [resumePath, setResumePath] = useState("");
  const [resumeOriginalName, setResumeOriginalName] =
    useState("");
  const [uploadingResume, setUploadingResume] =
    useState(false);

  // Build a complete file URL from the backend path.
  const getFileUrl = useCallback((filePath: string) => {
    if (!filePath) return "";

    if (
      filePath.startsWith("http://") ||
      filePath.startsWith("https://")
    ) {
      return filePath;
    }

    const baseUrl = api.defaults.baseURL;

    if (!baseUrl) return filePath;

    const serverUrl = baseUrl.replace(/\/api\/?$/, "");

    return `${serverUrl}/${filePath.replace(/^\/+/, "")}`;
  }, []);

  // Fetch profile
  const fetchProfile = useCallback(async () => {
    try {
      setLoading(true);

      const data = await getMyProfile();

      if (!data) {
        setForm(createInitialForm());
        setResumePath("");
        setResumeOriginalName("");
        return;
      }

      const commonFields = {
        phone: data.phone || "",
        location: data.location || "",
        profileImage: data.profileImage || "",
      };

      if ("skills" in data) {
        const seeker = data as JobSeekerProfile;

        setForm({
          ...createInitialForm(),
          ...commonFields,

          headline: seeker.headline || "",
          bio: seeker.bio || "",
          skills: seeker.skills?.join(", ") || "",

          education: seeker.education?.length
            ? seeker.education.map((item) => ({
                degree: item.degree || "",
                institution: item.institution || "",
                year: item.year || "",
              }))
            : createInitialForm().education,

          experience: seeker.experience?.length
            ? seeker.experience.map((item) => ({
                company: item.company || "",
                role: item.role || "",
                duration: item.duration || "",
                description: item.description || "",
              }))
            : createInitialForm().experience,
        });

        // Load existing resume details.
        setResumePath(seeker.resume || "");
        setResumeOriginalName(
          seeker.resumeOriginalName || ""
        );
      } else {
        const recruiter = data as RecruiterProfile;

        setForm({
          ...createInitialForm(),
          ...commonFields,
          designation: recruiter.designation || "",
          companyName: recruiter.companyName || "",
          companyWebsite: recruiter.companyWebsite || "",
          companyDescription:
            recruiter.companyDescription || "",
          companySize: recruiter.companySize || "",
          industry: recruiter.industry || "",
        });

        setResumePath("");
        setResumeOriginalName("");
      }
    } catch (error) {
      console.error("Profile fetch error:", error);
      toast.error("Unable to load your profile.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchProfile();
  }, [fetchProfile]);

  // Clean up photo preview URL.
  useEffect(() => {
    return () => {
      if (photoPreview) {
        URL.revokeObjectURL(photoPreview);
      }
    };
  }, [photoPreview]);

  // Normal form changes
  const handleChange = (
    event: ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // Education
  const handleEducationChange = (
    index: number,
    field: keyof EducationItem,
    value: string
  ) => {
    setForm((previous) => ({
      ...previous,
      education: previous.education.map((item, itemIndex) =>
        itemIndex === index
          ? { ...item, [field]: value }
          : item
      ),
    }));
  };

  const addEducation = () => {
    setForm((previous) => ({
      ...previous,
      education: [
        ...previous.education,
        {
          degree: "",
          institution: "",
          year: "",
        },
      ],
    }));
  };

  const removeEducation = (index: number) => {
    setForm((previous) => ({
      ...previous,
      education: previous.education.filter(
        (_, itemIndex) => itemIndex !== index
      ),
    }));
  };

  // Work experience
  const handleExperienceChange = (
    index: number,
    field: keyof ExperienceItem,
    value: string
  ) => {
    setForm((previous) => ({
      ...previous,
      experience: previous.experience.map(
        (item, itemIndex) =>
          itemIndex === index
            ? { ...item, [field]: value }
            : item
      ),
    }));
  };

  const addExperience = () => {
    setForm((previous) => ({
      ...previous,
      experience: [
        ...previous.experience,
        {
          company: "",
          role: "",
          duration: "",
          description: "",
        },
      ],
    }));
  };

  const removeExperience = (index: number) => {
    setForm((previous) => ({
      ...previous,
      experience: previous.experience.filter(
        (_, itemIndex) => itemIndex !== index
      ),
    }));
  };

  // Photo selection
  const handlePhotoChange = (
    event: ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      toast.error("Only JPG, PNG and WEBP images are allowed.");
      event.target.value = "";
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      toast.error("Image size must not exceed 2 MB.");
      event.target.value = "";
      return;
    }

    setSelectedPhoto(file);
    setPhotoPreview(URL.createObjectURL(file));

    event.target.value = "";
  };

  const cancelPhotoSelection = () => {
    setSelectedPhoto(null);
    setPhotoPreview("");
  };

  // Upload photo
  const handlePhotoUpload = async () => {
    if (!selectedPhoto) {
      toast.error("Please select an image first.");
      return;
    }

    try {
      setUploadingPhoto(true);

      const updatedProfile =
        await uploadProfilePhoto(selectedPhoto);

      setForm((previous) => ({
        ...previous,
        profileImage: updatedProfile.profileImage || "",
      }));

      setSelectedPhoto(null);
      setPhotoPreview("");

      window.dispatchEvent(new Event("profile-updated"));

      toast.success("Profile photo uploaded successfully.");

      await fetchProfile();
    } catch (error) {
      console.error("Profile photo upload error:", error);
      toast.error("Unable to upload profile photo.");
    } finally {
      setUploadingPhoto(false);
    }
  };

  // Save profile
  const handleSave = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (!user) {
      toast.error("Please log in again.");
      return;
    }

    try {
      setSaving(true);

      if (isJobSeeker) {
        const payload: Partial<JobSeekerProfile> = {
          phone: form.phone.trim(),
          location: form.location.trim(),
          profileImage: form.profileImage.trim(),
          headline: form.headline.trim(),
          bio: form.bio.trim(),

          skills: form.skills
            .split(",")
            .map((skill) => skill.trim())
            .filter(Boolean),

          education: form.education
            .filter(
              (item) =>
                item.degree.trim() ||
                item.institution.trim() ||
                item.year.trim()
            )
            .map((item) => ({
              degree: item.degree.trim(),
              institution: item.institution.trim(),
              year: item.year.trim(),
            })),

          experience: form.experience
            .filter(
              (item) =>
                item.company.trim() ||
                item.role.trim() ||
                item.duration.trim() ||
                item.description.trim()
            )
            .map((item) => ({
              company: item.company.trim(),
              role: item.role.trim(),
              duration: item.duration.trim(),
              description: item.description.trim(),
            })),
        };

        await updateMyProfile(payload);
      } else if (isRecruiter) {
        const payload: Partial<RecruiterProfile> = {
          phone: form.phone.trim(),
          location: form.location.trim(),
          profileImage: form.profileImage.trim(),
          designation: form.designation.trim(),
          companyName: form.companyName.trim(),
          companyWebsite: form.companyWebsite.trim(),
          companyDescription:
            form.companyDescription.trim(),
          companySize: form.companySize,
          industry: form.industry.trim(),
        };

        await updateMyProfile(payload);
      } else {
        toast.error("This account cannot update a profile.");
        return;
      }

      window.dispatchEvent(new Event("profile-updated"));

      toast.success("Profile updated successfully.");

      await fetchProfile();
    } catch (error) {
      console.error("Profile update error:", error);
      toast.error(
        "Unable to update profile. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  // Resume selection
  const handleResumeChange = (
    event: ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const extension = file.name
      .split(".")
      .pop()
      ?.toLowerCase();

    const allowedExtensions = ["pdf", "docx"];

    if (
      !extension ||
      !allowedExtensions.includes(extension)
    ) {
      toast.error("Only PDF and DOCX resumes are allowed.");
      event.target.value = "";
      return;
    }

    const allowedTypes = [
      "application/pdf",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];

    if (file.type && !allowedTypes.includes(file.type)) {
      toast.error("Invalid resume file type.");
      event.target.value = "";
      return;
    }

    setSelectedResume(file);

    // Allows selecting the same file again later.
    event.target.value = "";
  };

  // Upload or replace resume
  const handleResumeUpload = async () => {
    if (!selectedResume) {
      toast.error("Please select a resume first.");
      return;
    }

    try {
      setUploadingResume(true);

      const updatedProfile =
        await uploadMyResume(selectedResume);

      if (!("skills" in updatedProfile)) {
        throw new Error(
          "Invalid job seeker profile response."
        );
      }

      setResumePath(updatedProfile.resume || "");
      setResumeOriginalName(
        updatedProfile.resumeOriginalName ||
          selectedResume.name
      );

      setSelectedResume(null);

      window.dispatchEvent(new Event("profile-updated"));

      toast.success("Resume uploaded successfully.");
    } catch (error) {
      console.error("Resume upload error:", error);
      toast.error(
        "Unable to upload resume. Please try again."
      );
    } finally {
      setUploadingResume(false);
    }
  };

  const cancelResumeSelection = () => {
    setSelectedResume(null);
  };

  // CSS classes
  const inputClass =
    "w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  const labelClass =
    "mb-2 block text-sm font-medium text-gray-700";

  const sectionClass =
    "rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6";

  const scrollToProfileForm = () => {
    document.getElementById("profile-form")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  // Not logged in
  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="mx-auto max-w-3xl px-4 py-20 text-center">
          <h2 className="text-xl font-semibold text-gray-900">
            Please log in to view your profile
          </h2>

          <Link
            to="/login"
            className="mt-5 inline-block rounded-lg bg-blue-600 px-5 py-3 text-sm font-medium text-white hover:bg-blue-700"
          >
            Go to Login
          </Link>
        </div>
      </div>
    );
  }

  // Admin account
  if (!isJobSeeker && !isRecruiter) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="mx-auto max-w-3xl px-4 py-20 text-center">
          <h2 className="text-xl font-semibold text-gray-900">
            Profile is not available for this account.
          </h2>

          <Link
            to="/"
            className="mt-4 inline-block text-blue-600"
          >
            Return home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-gray-600 transition hover:text-blue-600"
        >
          <ArrowLeft size={17} />
          Back to Home
        </Link>

        {/* Profile header */}
        <div className="mb-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="h-28 bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-600" />

          <div className="px-6 pb-6">
            <div className="-mt-14 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-end">
                <div className="flex h-28 w-28 shrink-0 items-center justify-center overflow-hidden rounded-full border-4 border-white bg-blue-50 shadow-md">
                  {form.profileImage ? (
                    <img
                      src={getFileUrl(form.profileImage)}
                      alt={user.fullName}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <User size={45} className="text-blue-600" />
                  )}
                </div>

                <div className="pb-1">
                  <h2 className="text-xl font-bold text-slate-900">
                    {user.fullName}
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    {user.email}
                  </p>

                  <div className="mt-2 flex flex-wrap items-center gap-3">
                    <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold capitalize text-blue-700">
                      {user.role.replace("-", " ")}
                    </span>

                    {form.location && (
                      <span className="flex items-center gap-1 text-xs text-slate-500">
                        <MapPin size={14} />
                        {form.location}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={scrollToProfileForm}
                className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                Edit Profile
              </button>
            </div>
          </div>
        </div>

        {/* Page heading */}
        <div className="mb-8">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-100 p-3 text-blue-600">
              <User size={25} />
            </div>

            <div>
              <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
                My Profile
              </h1>

              <p className="mt-1 text-sm text-gray-500">
                Manage your personal and professional information.
              </p>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="rounded-xl border border-gray-200 bg-white p-12 text-center">
            <RefreshCw
              className="mx-auto animate-spin text-blue-600"
              size={28}
            />

            <p className="mt-3 text-sm text-gray-500">
              Loading your profile...
            </p>
          </div>
        ) : (
          <form
            id="profile-form"
            onSubmit={handleSave}
            className="space-y-6"
          >
            {/* Account information */}
            <section className={sectionClass}>
              <div className="mb-5 flex items-center gap-3">
                <User className="text-blue-600" size={21} />
                <h2 className="text-lg font-semibold text-gray-900">
                  Account Information
                </h2>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>Full Name</label>
                  <input
                    value={user.fullName}
                    disabled
                    className={`${inputClass} cursor-not-allowed bg-gray-100`}
                  />
                </div>

                <div>
                  <label className={labelClass}>
                    Email Address
                  </label>

                  <div className="relative">
                    <Mail
                      size={17}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                      value={user.email}
                      disabled
                      className={`${inputClass} cursor-not-allowed bg-gray-100 pl-10`}
                    />
                  </div>
                </div>

                <div>
                  <label className={labelClass}>Account Role</label>
                  <input
                    value={isJobSeeker ? "Job Seeker" : "Recruiter"}
                    disabled
                    className={`${inputClass} cursor-not-allowed bg-gray-100`}
                  />
                </div>
              </div>

              <p className="mt-4 text-xs text-gray-500">
                Account name, email and role are managed separately
                from your profile details.
              </p>
            </section>

            {/* Contact information */}
            <section className={sectionClass}>
              <div className="mb-5 flex items-center gap-3">
                <Phone className="text-blue-600" size={21} />
                <h2 className="text-lg font-semibold text-gray-900">
                  Contact Information
                </h2>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>Phone Number</label>
                  <input
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="Enter phone number"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Location</label>

                  <div className="relative">
                    <MapPin
                      size={17}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                      name="location"
                      value={form.location}
                      onChange={handleChange}
                      placeholder="City, State"
                      className={`${inputClass} pl-10`}
                    />
                  </div>
                </div>

                {/* Profile photo */}
                <div className="sm:col-span-2">
                  <label className={labelClass}>
                    Profile Photo
                  </label>

                  <div className="flex flex-col gap-5 rounded-xl border border-gray-200 p-5 sm:flex-row sm:items-center">
                    <div className="flex h-28 w-28 shrink-0 items-center justify-center overflow-hidden rounded-full border border-gray-200 bg-gray-100">
                      {photoPreview || form.profileImage ? (
                        <img
                          src={
                            photoPreview ||
                            getFileUrl(form.profileImage)
                          }
                          alt="Profile"
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <User
                          size={42}
                          className="text-gray-400"
                        />
                      )}
                    </div>

                    <div className="flex-1">
                      <p className="font-medium text-gray-900">
                        Upload your profile photo
                      </p>

                      <p className="mt-1 text-sm text-gray-500">
                        JPG, PNG or WEBP. Maximum file size: 2 MB.
                      </p>

                      <div className="mt-4 flex flex-wrap gap-2">
                        <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50">
                          <Camera size={17} />
                          Choose Photo

                          <input
                            type="file"
                            accept="image/jpeg,image/png,image/webp"
                            onChange={handlePhotoChange}
                            className="hidden"
                            disabled={uploadingPhoto}
                          />
                        </label>

                        {selectedPhoto && (
                          <>
                            <button
                              type="button"
                              onClick={() => void handlePhotoUpload()}
                              disabled={uploadingPhoto}
                              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                              {uploadingPhoto ? (
                                <RefreshCw
                                  size={16}
                                  className="animate-spin"
                                />
                              ) : (
                                <Upload size={16} />
                              )}

                              {uploadingPhoto
                                ? "Uploading..."
                                : "Upload Photo"}
                            </button>

                            <button
                              type="button"
                              onClick={cancelPhotoSelection}
                              disabled={uploadingPhoto}
                              className="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-gray-600 hover:bg-gray-50"
                            >
                              <X size={16} />
                              Cancel
                            </button>
                          </>
                        )}
                      </div>

                      {selectedPhoto && (
                        <p className="mt-3 break-all text-xs text-gray-500">
                          Selected: {selectedPhoto.name}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Job seeker fields */}
            {isJobSeeker && (
              <>
                {/* Professional information */}
                <section className={sectionClass}>
                  <div className="mb-5 flex items-center gap-3">
                    <Briefcase
                      className="text-blue-600"
                      size={21}
                    />

                    <h2 className="text-lg font-semibold text-gray-900">
                      Professional Information
                    </h2>
                  </div>

                  <div className="space-y-5">
                    <div>
                      <label className={labelClass}>
                        Professional Headline
                      </label>

                      <input
                        name="headline"
                        value={form.headline}
                        onChange={handleChange}
                        placeholder="e.g. MERN Stack Developer | React Developer"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>About Me</label>

                      <textarea
                        name="bio"
                        value={form.bio}
                        onChange={handleChange}
                        rows={5}
                        placeholder="Write a short professional introduction..."
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>Skills</label>

                      <textarea
                        name="skills"
                        value={form.skills}
                        onChange={handleChange}
                        rows={3}
                        placeholder="React, JavaScript, TypeScript, Node.js, MongoDB"
                        className={inputClass}
                      />

                      <p className="mt-1 text-xs text-gray-500">
                        Separate skills using commas.
                      </p>
                    </div>
                  </div>
                </section>

                {/* Education */}
                <section className={sectionClass}>
                  <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-3">
                      <GraduationCap
                        className="text-blue-600"
                        size={21}
                      />

                      <div>
                        <h2 className="text-lg font-semibold text-gray-900">
                          Education
                        </h2>

                        <p className="text-xs text-gray-500">
                          Add your academic qualifications.
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={addEducation}
                      className="inline-flex items-center justify-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700 transition hover:bg-blue-100"
                    >
                      <Plus size={16} />
                      Add Education
                    </button>
                  </div>

                  <div className="space-y-5">
                    {form.education.map((item, index) => (
                      <div
                        key={index}
                        className="rounded-xl border border-gray-200 bg-gray-50 p-4 sm:p-5"
                      >
                        <div className="mb-4 flex items-center justify-between">
                          <h3 className="font-semibold text-gray-800">
                            Education #{index + 1}
                          </h3>

                          {form.education.length > 1 && (
                            <button
                              type="button"
                              onClick={() => removeEducation(index)}
                              className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50"
                            >
                              <X size={16} />
                              Remove
                            </button>
                          )}
                        </div>

                        <div className="grid gap-5 sm:grid-cols-2">
                          <div>
                            <label className={labelClass}>
                              Degree
                            </label>

                            <input
                              value={item.degree}
                              onChange={(event) =>
                                handleEducationChange(
                                  index,
                                  "degree",
                                  event.target.value
                                )
                              }
                              placeholder="e.g. Bachelor of Computer Applications"
                              className={inputClass}
                            />
                          </div>

                          <div>
                            <label className={labelClass}>
                              Institution
                            </label>

                            <input
                              value={item.institution}
                              onChange={(event) =>
                                handleEducationChange(
                                  index,
                                  "institution",
                                  event.target.value
                                )
                              }
                              placeholder="College or university name"
                              className={inputClass}
                            />
                          </div>

                          <div className="sm:col-span-2">
                            <label className={labelClass}>
                              Graduation Year
                            </label>

                            <input
                              value={item.year}
                              onChange={(event) =>
                                handleEducationChange(
                                  index,
                                  "year",
                                  event.target.value
                                )
                              }
                              placeholder="e.g. 2026"
                              className={inputClass}
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Work experience */}
                <section className={sectionClass}>
                  <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-3">
                      <Briefcase
                        className="text-blue-600"
                        size={21}
                      />

                      <div>
                        <h2 className="text-lg font-semibold text-gray-900">
                          Work Experience
                        </h2>

                        <p className="text-xs text-gray-500">
                          Add your internships and professional experience.
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={addExperience}
                      className="inline-flex items-center justify-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700 transition hover:bg-blue-100"
                    >
                      <Plus size={16} />
                      Add Experience
                    </button>
                  </div>

                  <div className="space-y-5">
                    {form.experience.map((item, index) => (
                      <div
                        key={index}
                        className="rounded-xl border border-gray-200 bg-gray-50 p-4 sm:p-5"
                      >
                        <div className="mb-4 flex items-center justify-between">
                          <h3 className="font-semibold text-gray-800">
                            Experience #{index + 1}
                          </h3>

                          {form.experience.length > 1 && (
                            <button
                              type="button"
                              onClick={() => removeExperience(index)}
                              className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50"
                            >
                              <X size={16} />
                              Remove
                            </button>
                          )}
                        </div>

                        <div className="grid gap-5 sm:grid-cols-2">
                          <div>
                            <label className={labelClass}>
                              Company
                            </label>

                            <input
                              value={item.company}
                              onChange={(event) =>
                                handleExperienceChange(
                                  index,
                                  "company",
                                  event.target.value
                                )
                              }
                              placeholder="Company name"
                              className={inputClass}
                            />
                          </div>

                          <div>
                            <label className={labelClass}>
                              Job Role
                            </label>

                            <input
                              value={item.role}
                              onChange={(event) =>
                                handleExperienceChange(
                                  index,
                                  "role",
                                  event.target.value
                                )
                              }
                              placeholder="e.g. Android Development Intern"
                              className={inputClass}
                            />
                          </div>

                          <div className="sm:col-span-2">
                            <label className={labelClass}>
                              Duration
                            </label>

                            <input
                              value={item.duration}
                              onChange={(event) =>
                                handleExperienceChange(
                                  index,
                                  "duration",
                                  event.target.value
                                )
                              }
                              placeholder="e.g. August 2025 - September 2025"
                              className={inputClass}
                            />
                          </div>

                          <div className="sm:col-span-2">
                            <label className={labelClass}>
                              Description
                            </label>

                            <textarea
                              value={item.description}
                              onChange={(event) =>
                                handleExperienceChange(
                                  index,
                                  "description",
                                  event.target.value
                                )
                              }
                              rows={4}
                              placeholder="Describe your responsibilities, technologies and achievements..."
                              className={inputClass}
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Resume upload */}
                <section className={sectionClass}>
                  <div className="mb-5 flex items-center gap-3">
                    <FileText
                      className="text-blue-600"
                      size={21}
                    />

                    <div>
                      <h2 className="text-lg font-semibold text-gray-900">
                        Resume
                      </h2>

                      <p className="text-xs text-gray-500">
                        Upload or replace your professional resume.
                      </p>
                    </div>
                  </div>

                  <div className="rounded-xl border border-gray-200 bg-gray-50 p-4 sm:p-5">
                    {resumePath ? (
                      <div className="mb-4 flex flex-col gap-3 rounded-lg border border-green-200 bg-green-50 p-4 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex min-w-0 items-center gap-3">
                          <div className="rounded-lg bg-white p-3 text-green-700">
                            <FileText size={24} />
                          </div>

                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-gray-900">
                              Resume uploaded
                            </p>

                            <p className="break-all text-xs text-gray-600">
                              {resumeOriginalName || "Resume"}
                            </p>
                          </div>
                        </div>

                        <a
                          href={getFileUrl(resumePath)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-green-300 bg-white px-4 py-2 text-sm font-medium text-green-700 hover:bg-green-100"
                        >
                          <Download size={16} />
                          View Resume
                        </a>
                      </div>
                    ) : (
                      <div className="mb-4 rounded-lg border border-dashed border-gray-300 bg-white p-5 text-center">
                        <FileText
                          size={32}
                          className="mx-auto text-gray-400"
                        />

                        <p className="mt-2 text-sm font-medium text-gray-800">
                          No resume uploaded yet
                        </p>

                        <p className="mt-1 text-xs text-gray-500">
                          Upload your resume in PDF or DOCX format.
                        </p>
                      </div>
                    )}

                    <div>
                      <label className={labelClass}>
                        {resumePath
                          ? "Replace Resume"
                          : "Choose Resume"}
                      </label>

                      <input
                        type="file"
                        accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                        onChange={handleResumeChange}
                        disabled={uploadingResume}
                        className="block w-full cursor-pointer rounded-lg border border-gray-300 bg-white text-sm text-gray-700 file:mr-4 file:cursor-pointer file:border-0 file:bg-blue-50 file:px-4 file:py-3 file:text-sm file:font-medium file:text-blue-700 hover:file:bg-blue-100 disabled:opacity-60"
                      />

                      <p className="mt-2 text-xs text-gray-500">
                        Accepted formats: PDF and DOCX.
                      </p>
                    </div>

                    {selectedResume && (
                      <div className="mt-4 flex flex-col gap-3 rounded-lg border border-blue-200 bg-blue-50 p-4 sm:flex-row sm:items-center sm:justify-between">
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-gray-800">
                            Selected resume
                          </p>

                          <p className="break-all text-xs text-gray-600">
                            {selectedResume.name}
                          </p>

                          <p className="mt-1 text-xs text-gray-500">
                            {(selectedResume.size / 1024 / 1024).toFixed(2)} MB
                          </p>
                        </div>

                        <div className="flex shrink-0 gap-2">
                          <button
                            type="button"
                            onClick={() => void handleResumeUpload()}
                            disabled={uploadingResume}
                            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                          >
                            {uploadingResume ? (
                              <RefreshCw
                                size={16}
                                className="animate-spin"
                              />
                            ) : (
                              <Upload size={16} />
                            )}

                            {uploadingResume
                              ? "Uploading..."
                              : "Upload Resume"}
                          </button>

                          <button
                            type="button"
                            onClick={cancelResumeSelection}
                            disabled={uploadingResume}
                            className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-600 hover:bg-gray-100"
                          >
                            <X size={16} />
                            Cancel
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </section>
              </>
            )}

            {/* Recruiter information */}
            {isRecruiter && (
              <section className={sectionClass}>
                <div className="mb-5 flex items-center gap-3">
                  <Building2
                    className="text-blue-600"
                    size={21}
                  />

                  <h2 className="text-lg font-semibold text-gray-900">
                    Recruiter Information
                  </h2>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className={labelClass}>
                      Designation
                    </label>

                    <input
                      name="designation"
                      value={form.designation}
                      onChange={handleChange}
                      placeholder="e.g. HR Manager"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>
                      Company Name
                    </label>

                    <input
                      name="companyName"
                      value={form.companyName}
                      onChange={handleChange}
                      placeholder="Enter company name"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Industry</label>

                    <input
                      name="industry"
                      value={form.industry}
                      onChange={handleChange}
                      placeholder="e.g. Information Technology"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>
                      Company Size
                    </label>

                    <select
                      name="companySize"
                      value={form.companySize}
                      onChange={handleChange}
                      className={inputClass}
                    >
                      <option value="">Select company size</option>
                      <option value="1-10">1-10 employees</option>
                      <option value="11-50">11-50 employees</option>
                      <option value="51-200">51-200 employees</option>
                      <option value="201-500">201-500 employees</option>
                      <option value="501-1000">501-1000 employees</option>
                      <option value="1000+">1000+ employees</option>
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label className={labelClass}>
                      Company Website
                    </label>

                    <div className="relative">
                      <Globe
                        size={17}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                      />

                      <input
                        name="companyWebsite"
                        value={form.companyWebsite}
                        onChange={handleChange}
                        placeholder="https://company.com"
                        className={`${inputClass} pl-10`}
                      />
                    </div>
                  </div>

                  <div className="sm:col-span-2">
                    <label className={labelClass}>
                      Company Description
                    </label>

                    <textarea
                      name="companyDescription"
                      value={form.companyDescription}
                      onChange={handleChange}
                      rows={5}
                      placeholder="Tell candidates about your company..."
                      className={inputClass}
                    />
                  </div>
                </div>
              </section>
            )}

            {/* Action buttons */}
            <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => void fetchProfile()}
                disabled={
                  saving ||
                  loading ||
                  uploadingPhoto ||
                  uploadingResume
                }
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-5 py-3 text-sm font-medium text-gray-700 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <RefreshCw size={17} />
                Reload Profile
              </button>

              <button
                type="submit"
                disabled={
                  saving ||
                  uploadingPhoto ||
                  uploadingResume
                }
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {saving ? (
                  <>
                    <RefreshCw
                      size={17}
                      className="animate-spin"
                    />
                    Saving...
                  </>
                ) : (
                  <>
                    <Save size={17} />
                    Save Profile
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </main>
    </div>
  );
};

export default Profile;
