import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Trash2, LogOut, Image, FileText, CalendarDays, Upload, Users, MapPin, Clock, Link, Settings, Pencil, Plus, Save, RefreshCw, Mail } from "lucide-react";
import { useNavigate } from "react-router-dom";
import ChapelLoader from "@/components/ui/chapel-loader";

type TabKey = "site" | "leadership" | "services" | "gallery" | "materials" | "branches" | "socials" | "events" | "contact";

const AdminDashboard = () => {
  const [session, setSession] = useState<any>(null);
  const [adminAccess, setAdminAccess] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authLoading, setAuthLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<TabKey>("site");
  const { toast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    const { data: authListener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      setLoading(false);
    });
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setLoading(false);
    });
    return () => authListener.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    let active = true;
    if (!session) {
      setAdminAccess(false);
      return;
    }
    setAdminAccess(null);
    supabase.from("user_roles").select("role")
      .eq("user_id", session.user.id).eq("role", "admin").maybeSingle()
      .then(({ data, error }) => {
        if (active) setAdminAccess(!error && !!data);
      });
    return () => { active = false; };
  }, [session?.user?.id]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthLoading(true);
    const identifier = email.trim();
    const credentials = identifier.includes("@") ? { email: identifier, password } : { phone: identifier, password };
    const { error } = await supabase.auth.signInWithPassword(credentials);
    if (error) toast({ title: "Login failed", description: error.message, variant: "destructive" });
    setAuthLoading(false);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setSession(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <ChapelLoader label="Preparing the dashboard" />
      </div>
    );
  }

  if (!session) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background px-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <img src="/lovable-uploads/cot_logo.png" alt="COT Logo" className="h-16 w-16 mx-auto mb-2 object-contain" />
            <CardTitle className="font-serif text-primary">Admin Login</CardTitle>
            <p className="text-sm text-muted-foreground">Chapel of Transformation</p>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <Input type="text" placeholder="Email address or admin phone number" value={email} onChange={(e) => setEmail(e.target.value)} required />
              <Input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
              <Button type="submit" className="w-full" disabled={authLoading}>
                {authLoading ? <ChapelLoader compact label="" className="mr-2" /> : null}Sign In
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (adminAccess === null) return <div className="min-h-screen flex items-center justify-center"><ChapelLoader label="Checking administrator access" /></div>;
  if (!adminAccess) return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <Card className="w-full max-w-md"><CardHeader><CardTitle className="text-primary">Administrator access required</CardTitle></CardHeader>
        <CardContent className="space-y-4"><p className="text-sm text-muted-foreground">This account is signed in but does not have the Chapel administrator role. Sign out and use an authorised admin account.</p><Button className="w-full" onClick={handleLogout}>Sign out</Button></CardContent>
      </Card>
    </div>
  );

  const tabs: { key: TabKey; label: string; icon: any }[] = [
    { key: "site", label: "Site Text", icon: Settings },
    { key: "leadership", label: "Leadership", icon: Users },
    { key: "services", label: "Services", icon: Clock },
    { key: "gallery", label: "Gallery", icon: Image },
    { key: "materials", label: "Materials", icon: FileText },
    { key: "branches", label: "Branches", icon: MapPin },
    { key: "socials", label: "Socials", icon: Link },
    { key: "events", label: "Events", icon: CalendarDays },
    { key: "contact", label: "Messages", icon: Mail },
  ];

  return (
    <div className="min-h-screen bg-muted/30">
      <header className="bg-background border-b sticky top-0 z-40">
        <div className="container mx-auto px-4 flex items-center justify-between h-14">
          <div className="flex items-center gap-3">
            <img src="/lovable-uploads/cot_logo.png" alt="COT" className="h-8 w-8 object-contain" />
            <h1 className="font-serif font-bold text-primary text-lg">Admin Dashboard</h1>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" asChild><a href="/" target="_blank" rel="noopener noreferrer">View Site</a></Button>
            <Button variant="outline" size="sm" onClick={handleLogout}><LogOut className="h-4 w-4 mr-1" /> Logout</Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-wrap gap-2 mb-6">
          {tabs.map(({ key, label, icon: Icon }) => (
            <Button key={key} variant={activeTab === key ? "default" : "outline"} size="sm" onClick={() => setActiveTab(key)} className="gap-1.5">
              <Icon className="h-3.5 w-3.5" /> {label}
            </Button>
          ))}
        </div>

        {activeTab === "site" && <SiteTextTab />}
        {activeTab === "leadership" && <LeadershipTab />}
        {activeTab === "services" && <ServiceTimesTab />}
        {activeTab === "gallery" && <GalleryTab />}
        {activeTab === "materials" && <MaterialsTab />}
        {activeTab === "branches" && <BranchesTab />}
        {activeTab === "socials" && <SocialsTab />}
        {activeTab === "events" && <EventsTab />}
        {activeTab === "contact" && <ContactTab />}
      </div>
    </div>
  );
};

// ========== SITE TEXT TAB ==========
const SiteTextTab = () => {
  const [items, setItems] = useState<any[]>([]);
  const [saving, setSaving] = useState<string | null>(null);
  const { toast } = useToast();

  useEffect(() => { fetchItems(); }, []);
  const fetchItems = async () => {
    const { data } = await supabase.from("site_content").select("*").order("section");
    if (data) setItems(data);
  };

  const updateItem = async (id: string, value: string) => {
    setSaving(id);
    const { error } = await supabase.from("site_content")
      .update({ value, updated_at: new Date().toISOString() }).eq("id", id);
    if (error) {
      toast({ title: "Save failed", description: error.message, variant: "destructive" });
    } else {
      setItems((current) => current.map((item) => item.id === id ? { ...item, value } : item));
      toast({ title: "Website content saved", description: "Your change has been stored." });
    }
    setSaving(null);
  };

  const grouped = items.reduce<Record<string, any[]>>((acc, item) => {
    if (!acc[item.section]) acc[item.section] = [];
    acc[item.section].push(item);
    return acc;
  }, {});

  return (
    <div className="space-y-6">
      <p className="text-sm text-muted-foreground">Edit the text content across all sections of your website.</p>
      {Object.entries(grouped).map(([section, sectionItems]) => (
        <Card key={section}>
          <CardHeader><CardTitle className="text-base capitalize">{section} Section</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            {sectionItems.map((item: any) => (
              <div key={item.id}>
                <label className="text-sm font-medium text-muted-foreground mb-1 block">{item.key.replace(/_/g, " ")}</label>
                <div className="flex gap-2">
                  <Textarea
                    defaultValue={item.value}
                    id={`content-${item.id}`}
                    rows={item.value.length > 100 ? 3 : 1}
                    className="flex-1"
                  />
                  <Button
                    size="sm"
                    disabled={saving === item.id}
                    onClick={() => {
                      const el = document.getElementById(`content-${item.id}`) as HTMLTextAreaElement;
                      updateItem(item.id, el.value);
                    }}
                  >
                    {saving === item.id ? <ChapelLoader compact label="" /> : <Save className="h-3.5 w-3.5" />}
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

// ========== LEADERSHIP TAB ==========
const LeadershipTab = () => {
  const [leaders, setLeaders] = useState<any[]>([]);
  const [name, setName] = useState("");
  const [position, setPosition] = useState("");
  const [description, setDescription] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [editPosition, setEditPosition] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const { toast } = useToast();

  useEffect(() => { fetchLeaders(); }, []);
  const fetchLeaders = async () => {
    const { data } = await supabase.from("leaders").select("*").order("display_order");
    if (data) setLeaders(data);
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setSaving(true);
    let imageUrl: string | null = null;
    if (imageFile) {
      const fileName = `leaders/${Date.now()}-${imageFile.name.replace(/[^a-zA-Z0-9.-]/g, "_")}`;
      const { error } = await supabase.storage.from("gallery").upload(fileName, imageFile, { contentType: imageFile.type, upsert: false });
      if (error) { toast({ title: "Leader photo upload failed", description: error.message, variant: "destructive" }); setSaving(false); return; }
      const { data: urlData } = supabase.storage.from("gallery").getPublicUrl(fileName);
      imageUrl = urlData.publicUrl;
    }
    const { error } = await supabase.from("leaders").insert({ name, position, description, image_url: imageUrl, display_order: leaders.length + 1 });
    if (error) { toast({ title: "Could not add leader", description: error.message, variant: "destructive" }); setSaving(false); return; }
    toast({ title: "Leader added!" });
    setName(""); setPosition(""); setDescription(""); setImageFile(null);
    await fetchLeaders();
    setSaving(false);
  };

  const saveLeader = async (id: string) => {
    const { error } = await supabase.from("leaders").update({ name: editName.trim(), position: editPosition.trim(), description: editDescription.trim() }).eq("id", id);
    if (error) { toast({ title: "Could not update leader", description: error.message, variant: "destructive" }); return; }
    setEditingId(null); toast({ title: "Leader updated" }); await fetchLeaders();
  };
  const deleteLeader = async (id: string) => {
    const { error } = await supabase.from("leaders").delete().eq("id", id);
    if (error) { toast({ title: "Could not remove leader", description: error.message, variant: "destructive" }); return; }
    toast({ title: "Leader removed" }); fetchLeaders();
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader><CardTitle className="text-base">Add Leader</CardTitle></CardHeader>
        <CardContent>
          <form onSubmit={handleAdd} className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} required />
              <Input placeholder="Position (e.g. Chaplain)" value={position} onChange={(e) => setPosition(e.target.value)} required />
            </div>
            <Textarea placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} />
            <div>
              <label className="text-sm text-muted-foreground">Photo</label>
              <Input type="file" accept="image/*" onChange={(e) => setImageFile(e.target.files?.[0] || null)} />
            </div>
            <Button type="submit" disabled={saving}>
              {saving ? <ChapelLoader compact label="" className="mr-2" /> : <Plus className="h-4 w-4 mr-2" />}Add Leader
            </Button>
          </form>
        </CardContent>
      </Card>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {leaders.map((l) => (
          <Card key={l.id}>
            <CardContent className="p-4">
              <div className="flex gap-4">
                {l.image_url && <img src={l.image_url} alt={l.name} className="w-20 h-20 rounded-lg object-cover" />}
                <div className="flex-1 min-w-0">
                  {editingId === l.id ? (
                    <div className="space-y-2">
                      <Input value={editName} onChange={(e) => setEditName(e.target.value)} placeholder="Name" />
                      <Input value={editPosition} onChange={(e) => setEditPosition(e.target.value)} placeholder="Position" />
                      <Textarea value={editDescription} onChange={(e) => setEditDescription(e.target.value)} placeholder="Description" />
                      <div className="flex gap-2"><Button size="sm" onClick={() => saveLeader(l.id)}><Save className="h-3.5 w-3.5 mr-1" />Save</Button><Button size="sm" variant="outline" onClick={() => setEditingId(null)}>Cancel</Button></div>
                    </div>
                  ) : (
                    <>
                      <p className="font-semibold">{l.name}</p>
                      <Badge variant="outline" className="text-xs">{l.position}</Badge>
                      <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{l.description}</p>
                    </>
                  )}
                </div>
                <div className="flex shrink-0">
                  <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => { setEditingId(l.id); setEditName(l.name); setEditPosition(l.position); setEditDescription(l.description || ""); }}><Pencil className="h-3.5 w-3.5" /></Button>
                  <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive" onClick={() => deleteLeader(l.id)}><Trash2 className="h-3.5 w-3.5" /></Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

// ========== SERVICE TIMES TAB ==========
const ServiceTimesTab = () => {
  const [services, setServices] = useState<any[]>([]);
  const [title, setTitle] = useState("");
  const [day, setDay] = useState("");
  const [time, setTime] = useState("");
  const [desc, setDesc] = useState("");
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDay, setEditDay] = useState("");
  const [editTime, setEditTime] = useState("");
  const [editDesc, setEditDesc] = useState("");
  const { toast } = useToast();

  useEffect(() => { fetchServices(); }, []);
  const fetchServices = async () => {
    const { data } = await supabase.from("service_times").select("*").order("display_order");
    if (data) setServices(data);
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    await supabase.from("service_times").insert({ title, day, time, description: desc, display_order: services.length + 1 });
    toast({ title: "Service time added!" });
    setTitle(""); setDay(""); setTime(""); setDesc("");
    fetchServices();
    setSaving(false);
  };

  const saveService = async (id: string) => {
    const { error } = await supabase.from("service_times").update({ title: editTitle.trim(), day: editDay.trim(), time: editTime.trim(), description: editDesc.trim() }).eq("id", id);
    if (error) { toast({ title: "Could not update service", description: error.message, variant: "destructive" }); return; }
    setEditingId(null); toast({ title: "Service updated" }); await fetchServices();
  };
  const deleteService = async (id: string) => {
    const { error } = await supabase.from("service_times").delete().eq("id", id);
    if (error) { toast({ title: "Could not remove service", description: error.message, variant: "destructive" }); return; }
    toast({ title: "Service time removed" }); fetchServices();
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader><CardTitle className="text-base">Add Service Time</CardTitle></CardHeader>
        <CardContent>
          <form onSubmit={handleAdd} className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <Input placeholder="Title (e.g. Sunday Service)" value={title} onChange={(e) => setTitle(e.target.value)} required />
              <Input placeholder="Day (e.g. Every Sunday)" value={day} onChange={(e) => setDay(e.target.value)} required />
              <Input placeholder="Time (e.g. 8:00 AM)" value={time} onChange={(e) => setTime(e.target.value)} required />
            </div>
            <Input placeholder="Description (optional)" value={desc} onChange={(e) => setDesc(e.target.value)} />
            <Button type="submit" disabled={saving}>
              {saving ? <ChapelLoader compact label="" className="mr-2" /> : <Plus className="h-4 w-4 mr-2" />}Add
            </Button>
          </form>
        </CardContent>
      </Card>
      <div className="space-y-2">
        {services.map((s) => (
          <Card key={s.id}>
            <CardContent className="p-3 flex items-center justify-between">
              <div className="flex-1 min-w-0">
                {editingId === s.id ? (
                  <div className="space-y-2">
                    <Input value={editTitle} onChange={(e) => setEditTitle(e.target.value)} placeholder="Title" />
                    <div className="grid grid-cols-2 gap-2"><Input value={editDay} onChange={(e) => setEditDay(e.target.value)} placeholder="Day" /><Input value={editTime} onChange={(e) => setEditTime(e.target.value)} placeholder="Time" /></div>
                    <Input value={editDesc} onChange={(e) => setEditDesc(e.target.value)} placeholder="Description" />
                    <div className="flex gap-2"><Button size="sm" onClick={() => saveService(s.id)}><Save className="h-3.5 w-3.5 mr-1" />Save</Button><Button size="sm" variant="outline" onClick={() => setEditingId(null)}>Cancel</Button></div>
                  </div>
                ) : <><p className="font-semibold text-sm">{s.title}</p><p className="text-xs text-muted-foreground">{s.day} • {s.time}</p><p className="text-xs text-muted-foreground">{s.description}</p></>}
              </div>
              <div className="flex">
                <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => { setEditingId(s.id); setEditTitle(s.title); setEditDay(s.day); setEditTime(s.time); setEditDesc(s.description || ""); }}><Pencil className="h-3.5 w-3.5" /></Button>
                <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive" onClick={() => deleteService(s.id)}><Trash2 className="h-3.5 w-3.5" /></Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

// ========== GALLERY TAB ==========
const GalleryTab = () => {
  const [images, setImages] = useState<any[]>([]);
  const [uploading, setUploading] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingTitle, setEditingTitle] = useState("");
  const { toast } = useToast();

  useEffect(() => { fetchImages(); }, []);
  const fetchImages = async () => {
    const { data, error } = await supabase.from("gallery_images").select("*").order("created_at", { ascending: false });
    if (error) toast({ title: "Could not load gallery", description: error.message, variant: "destructive" });
    if (data) setImages(data);
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    setUploading(true);
    let successCount = 0;
    const errors: string[] = [];
    try {
      const { data: authData } = await supabase.auth.getUser();
      if (!authData.user) throw new Error("Your session has expired. Sign in again.");
      const { data: role, error: roleError } = await supabase.from("user_roles").select("role")
        .eq("user_id", authData.user.id).eq("role", "admin").maybeSingle();
      if (roleError || !role) throw new Error("This account does not have administrator upload permission.");
      for (const file of files) {
        if (!file.type.startsWith("image/")) { errors.push(`${file.name}: Select an image file.`); continue; }
        if (file.size > 10 * 1024 * 1024) { errors.push(`${file.name}: Maximum image size is 10 MB.`); continue; }
        const safeName = file.name.replace(/[^a-zA-Z0-9.-]/g, "_");
        const fileName = `gallery/${Date.now()}-${Math.random().toString(36).slice(2, 8)}-${safeName}`;
        const { data: uploaded, error: upErr } = await supabase.storage.from("gallery").upload(fileName, file, { contentType: file.type, upsert: false });
        if (upErr) { errors.push(`${file.name}: ${upErr.message}`); continue; }
        const { data: urlData } = supabase.storage.from("gallery").getPublicUrl(uploaded.path);
        const { error: insErr } = await supabase.from("gallery_images").insert({
          title: file.name.replace(/\.[^/.]+$/, "").substring(0, 100), image_url: urlData.publicUrl,
        });
        if (insErr) {
          await supabase.storage.from("gallery").remove([uploaded.path]);
          errors.push(`${file.name}: Gallery record failed: ${insErr.message}`);
          continue;
        }
        successCount++;
      }
      if (successCount) toast({ title: `${successCount} image${successCount > 1 ? "s" : ""} uploaded successfully.` });
      if (errors.length) toast({ title: "Some images could not be uploaded", description: errors.join("; ").slice(0, 500), variant: "destructive" });
      await fetchImages();
    } catch (error: any) {
      toast({ title: "Upload failed", description: error.message || "Please sign in again.", variant: "destructive" });
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const saveImageTitle = async (id: string) => {
    const { error } = await supabase.from("gallery_images").update({ title: editingTitle.trim() }).eq("id", id);
    if (error) { toast({ title: "Could not update image", description: error.message, variant: "destructive" }); return; }
    toast({ title: "Image details updated" });
    setEditingId(null);
    await fetchImages();
  };

  const deleteImage = async (id: string) => {
    const { error } = await supabase.from("gallery_images").delete().eq("id", id);
    if (error) { toast({ title: "Could not delete image", description: error.message, variant: "destructive" }); return; }
    toast({ title: "Image deleted" });
    await fetchImages();
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader><CardTitle className="text-base">Upload Gallery Photos</CardTitle></CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground mb-3">Upload JPG, PNG, WebP or other image files up to 10 MB each. You can edit titles or remove images below.</p>
          <label htmlFor="admin-gallery-upload">
            <Button asChild variant="default" disabled={uploading} className="cursor-pointer">
              <span>{uploading ? <ChapelLoader compact label="" className="mr-2" /> : <Upload className="mr-2 h-4 w-4" />}{uploading ? "Uploading..." : "Upload Photos (select multiple)"}</span>
            </Button>
          </label>
          <input id="admin-gallery-upload" type="file" accept="image/*" multiple className="hidden" onChange={handleUpload} disabled={uploading} />
        </CardContent>
      </Card>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        {images.map((img) => (
          <Card key={img.id} className="overflow-hidden">
            <div className="aspect-square overflow-hidden"><img src={img.image_url} alt={img.title} className="w-full h-full object-cover" /></div>
            <CardContent className="p-2 space-y-2">
              {editingId === img.id ? (
                <div className="flex gap-1">
                  <Input value={editingTitle} onChange={(e) => setEditingTitle(e.target.value)} className="h-8 text-xs" />
                  <Button size="icon" className="h-8 w-8" onClick={() => saveImageTitle(img.id)}><Save className="h-3.5 w-3.5" /></Button>
                </div>
              ) : (
                <div className="flex items-center justify-between gap-1">
                  <span className="text-xs truncate flex-1">{img.title}</span>
                  <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => { setEditingId(img.id); setEditingTitle(img.title || ""); }}><Pencil className="h-3.5 w-3.5" /></Button>
                  <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive" onClick={() => deleteImage(img.id)}><Trash2 className="h-3.5 w-3.5" /></Button>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

// ========== MATERIALS TAB ==========
const MaterialsTab = () => {
  const [materials, setMaterials] = useState<any[]>([]);
  const [uploading, setUploading] = useState(false);
  const [category, setCategory] = useState<"academic" | "spiritual">("academic");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editCategory, setEditCategory] = useState<"academic" | "spiritual">("academic");
  const { toast } = useToast();

  useEffect(() => { fetchMaterials(); }, []);
  const fetchMaterials = async () => {
    const { data } = await supabase.from("materials").select("*").order("created_at", { ascending: false });
    if (data) setMaterials(data);
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const fileName = `${category}/${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.-]/g, "_")}`;
    const ext = file.name.split(".").pop()?.toLowerCase() || "";
    const { error } = await supabase.storage.from("materials").upload(fileName, file, { contentType: file.type, upsert: false });
    if (error) { toast({ title: "Upload failed", description: error.message, variant: "destructive" }); setUploading(false); return; }
    const { data: urlData } = supabase.storage.from("materials").getPublicUrl(fileName);
    const { error: insertError } = await supabase.from("materials").insert({ title: file.name.replace(/\.[^/.]+$/, "").substring(0, 100), category, file_url: urlData.publicUrl, file_type: ext });
    if (insertError) { await supabase.storage.from("materials").remove([fileName]); toast({ title: "Could not save material", description: insertError.message, variant: "destructive" }); setUploading(false); return; }
    toast({ title: "Material uploaded!" });
    await fetchMaterials();
    setUploading(false);
    e.target.value = "";
  };

  const saveMaterial = async (id: string) => {
    const { error } = await supabase.from("materials").update({ title: editTitle.trim(), description: editDescription.trim() || null, category: editCategory }).eq("id", id);
    if (error) { toast({ title: "Could not update material", description: error.message, variant: "destructive" }); return; }
    setEditingId(null); toast({ title: "Material updated" }); await fetchMaterials();
  };
  const deleteMaterial = async (id: string) => {
    const { error } = await supabase.from("materials").delete().eq("id", id);
    if (error) { toast({ title: "Could not delete material", description: error.message, variant: "destructive" }); return; }
    toast({ title: "Material deleted" }); fetchMaterials();
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader><CardTitle className="text-base">Upload Material</CardTitle></CardHeader>
        <CardContent className="space-y-3">
          <div className="flex gap-2">
            <Button variant={category === "academic" ? "default" : "outline"} size="sm" onClick={() => setCategory("academic")}>Academic</Button>
            <Button variant={category === "spiritual" ? "default" : "outline"} size="sm" onClick={() => setCategory("spiritual")}>Spiritual</Button>
          </div>
          <label htmlFor="admin-material-upload">
            <Button asChild variant="default" disabled={uploading} className="cursor-pointer">
              <span>{uploading ? <ChapelLoader compact label="" className="mr-2" /> : <Upload className="mr-2 h-4 w-4" />}{uploading ? "Uploading..." : `Upload ${category} material`}</span>
            </Button>
          </label>
          <input id="admin-material-upload" type="file" accept=".pdf,.doc,.docx,.ppt,.pptx,.txt,.epub" className="hidden" onChange={handleUpload} disabled={uploading} />
        </CardContent>
      </Card>
      <div className="space-y-2">
        {materials.map((mat) => (
          <Card key={mat.id}>
            <CardContent className="p-3 flex items-center justify-between">
              <div className="flex-1 min-w-0">
                {editingId === mat.id ? (
                  <div className="space-y-2"><Input value={editTitle} onChange={(e) => setEditTitle(e.target.value)} placeholder="Title" /><Textarea value={editDescription} onChange={(e) => setEditDescription(e.target.value)} placeholder="Description" /><div className="flex gap-2"><Button size="sm" variant={editCategory === "academic" ? "default" : "outline"} onClick={() => setEditCategory("academic")}>Academic</Button><Button size="sm" variant={editCategory === "spiritual" ? "default" : "outline"} onClick={() => setEditCategory("spiritual")}>Spiritual</Button></div><div className="flex gap-2"><Button size="sm" onClick={() => saveMaterial(mat.id)}><Save className="h-3.5 w-3.5 mr-1" />Save</Button><Button size="sm" variant="outline" onClick={() => setEditingId(null)}>Cancel</Button></div></div>
                ) : <div className="flex items-center gap-3 min-w-0"><Badge variant="outline" className="text-xs">{mat.category}</Badge><div className="min-w-0"><span className="text-sm truncate block">{mat.title}</span><span className="text-xs text-muted-foreground">{mat.description}</span></div><Badge variant="secondary" className="text-xs">{mat.file_type}</Badge></div>}
              </div>
              <div className="flex shrink-0"><Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => { setEditingId(mat.id); setEditTitle(mat.title); setEditDescription(mat.description || ""); setEditCategory(mat.category); }}><Pencil className="h-3.5 w-3.5" /></Button><Button variant="ghost" size="icon" className="h-7 w-7 text-destructive" onClick={() => deleteMaterial(mat.id)}><Trash2 className="h-3.5 w-3.5" /></Button></div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

// ========== BRANCHES TAB ==========
const BranchesTab = () => {
  const [branches, setBranches] = useState<any[]>([]);
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [serviceTime, setServiceTime] = useState("");
  const [isMain, setIsMain] = useState(false);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [editLocation, setEditLocation] = useState("");
  const [editServiceTime, setEditServiceTime] = useState("");
  const [editIsMain, setEditIsMain] = useState(false);
  const { toast } = useToast();

  useEffect(() => { fetchBranches(); }, []);
  const fetchBranches = async () => {
    const { data } = await supabase.from("branches").select("*").order("display_order");
    if (data) setBranches(data);
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const { error } = await supabase.from("branches").insert({ name, location, service_time: serviceTime, phone: null, is_main: isMain, display_order: branches.length + 1 });
    if (error) toast({ title: "Could not add branch", description: error.message, variant: "destructive" });
    else { toast({ title: "Branch added!" }); setName(""); setLocation(""); setServiceTime(""); setIsMain(false); await fetchBranches(); }
    setSaving(false);
  };

  const saveBranch = async (id: string) => {
    const { error } = await supabase.from("branches").update({ name: editName.trim(), location: editLocation.trim(), service_time: editServiceTime.trim(), is_main: editIsMain, phone: null }).eq("id", id);
    if (error) { toast({ title: "Could not update branch", description: error.message, variant: "destructive" }); return; }
    setEditingId(null); toast({ title: "Branch updated" }); await fetchBranches();
  };
  const deleteBranch = async (id: string) => {
    const { error } = await supabase.from("branches").delete().eq("id", id);
    if (error) { toast({ title: "Could not remove branch", description: error.message, variant: "destructive" }); return; }
    toast({ title: "Branch removed" }); fetchBranches();
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader><CardTitle className="text-base">Add Branch</CardTitle></CardHeader>
        <CardContent>
          <form onSubmit={handleAdd} className="space-y-3">
            <Input placeholder="Branch name" value={name} onChange={(e) => setName(e.target.value)} required />
            <Input placeholder="Location" value={location} onChange={(e) => setLocation(e.target.value)} required />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Input placeholder="Service time" value={serviceTime} onChange={(e) => setServiceTime(e.target.value)} />
            </div>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={isMain} onChange={(e) => setIsMain(e.target.checked)} /> Main campus
            </label>
            <Button type="submit" disabled={saving}>
              {saving ? <ChapelLoader compact label="" className="mr-2" /> : <Plus className="h-4 w-4 mr-2" />}Add Branch
            </Button>
          </form>
        </CardContent>
      </Card>
      <div className="space-y-2">
        {branches.map((b) => (
          <Card key={b.id}>
            <CardContent className="p-3 flex items-center justify-between">
              <div className="flex-1 min-w-0">
                {editingId === b.id ? (
                  <div className="space-y-2">
                    <Input value={editName} onChange={(e) => setEditName(e.target.value)} placeholder="Branch name" />
                    <Input value={editLocation} onChange={(e) => setEditLocation(e.target.value)} placeholder="Location" />
                    <Input value={editServiceTime} onChange={(e) => setEditServiceTime(e.target.value)} placeholder="Service time" />
                    <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={editIsMain} onChange={(e) => setEditIsMain(e.target.checked)} /> Main campus</label>
                    <div className="flex gap-2"><Button size="sm" onClick={() => saveBranch(b.id)}><Save className="h-3.5 w-3.5 mr-1" />Save</Button><Button size="sm" variant="outline" onClick={() => setEditingId(null)}>Cancel</Button></div>
                  </div>
                ) : <><p className="font-semibold text-sm">{b.name} {b.is_main && <Badge variant="secondary" className="text-xs ml-2">Main</Badge>}</p><p className="text-xs text-muted-foreground">{b.location} • {b.service_time}</p></>}
              </div>
              <div className="flex">
                <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => { setEditingId(b.id); setEditName(b.name); setEditLocation(b.location); setEditServiceTime(b.service_time || ""); setEditIsMain(!!b.is_main); }}><Pencil className="h-3.5 w-3.5" /></Button>
                <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive" onClick={() => deleteBranch(b.id)}><Trash2 className="h-3.5 w-3.5" /></Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

// ========== SOCIALS TAB ==========
const SocialsTab = () => {
  const [links, setLinks] = useState<any[]>([]);
  const [platform, setPlatform] = useState("");
  const [url, setUrl] = useState("");
  const [desc, setDesc] = useState("");
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editPlatform, setEditPlatform] = useState("");
  const [editUrl, setEditUrl] = useState("");
  const [editDesc, setEditDesc] = useState("");
  const { toast } = useToast();

  useEffect(() => { fetchLinks(); }, []);
  const fetchLinks = async () => {
    const { data } = await supabase.from("social_links").select("*").order("display_order");
    if (data) setLinks(data);
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    await supabase.from("social_links").insert({ platform, url, description: desc, display_order: links.length + 1 });
    toast({ title: "Social link added!" });
    setPlatform(""); setUrl(""); setDesc("");
    fetchLinks();
    setSaving(false);
  };

  const saveLink = async (id: string) => {
    const { error } = await supabase.from("social_links").update({ platform: editPlatform.trim(), url: editUrl.trim(), description: editDesc.trim() }).eq("id", id);
    if (error) { toast({ title: "Could not update link", description: error.message, variant: "destructive" }); return; }
    setEditingId(null); toast({ title: "Social link updated" }); await fetchLinks();
  };
  const deleteLink = async (id: string) => {
    const { error } = await supabase.from("social_links").delete().eq("id", id);
    if (error) { toast({ title: "Could not remove link", description: error.message, variant: "destructive" }); return; }
    toast({ title: "Link removed" }); fetchLinks();
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader><CardTitle className="text-base">Add Social Link</CardTitle></CardHeader>
        <CardContent>
          <form onSubmit={handleAdd} className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Input placeholder="Platform (e.g. Facebook)" value={platform} onChange={(e) => setPlatform(e.target.value)} required />
              <Input placeholder="URL" value={url} onChange={(e) => setUrl(e.target.value)} required />
            </div>
            <Input placeholder="Description" value={desc} onChange={(e) => setDesc(e.target.value)} />
            <Button type="submit" disabled={saving}>
              {saving ? <ChapelLoader compact label="" className="mr-2" /> : <Plus className="h-4 w-4 mr-2" />}Add Link
            </Button>
          </form>
        </CardContent>
      </Card>
      <div className="space-y-2">
        {links.map((l) => (
          <Card key={l.id}>
            <CardContent className="p-3 flex items-center justify-between">
              <div className="flex-1 min-w-0">
                {editingId === l.id ? (
                  <div className="space-y-2"><Input value={editPlatform} onChange={(e) => setEditPlatform(e.target.value)} placeholder="Platform" /><Input value={editUrl} onChange={(e) => setEditUrl(e.target.value)} placeholder="URL" /><Input value={editDesc} onChange={(e) => setEditDesc(e.target.value)} placeholder="Description" /><div className="flex gap-2"><Button size="sm" onClick={() => saveLink(l.id)}><Save className="h-3.5 w-3.5 mr-1" />Save</Button><Button size="sm" variant="outline" onClick={() => setEditingId(null)}>Cancel</Button></div></div>
                ) : <><p className="font-semibold text-sm">{l.platform}</p><p className="text-xs text-muted-foreground truncate">{l.url}</p><p className="text-xs text-muted-foreground">{l.description}</p></>}
              </div>
              <div className="flex shrink-0"><Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => { setEditingId(l.id); setEditPlatform(l.platform); setEditUrl(l.url); setEditDesc(l.description || ""); }}><Pencil className="h-3.5 w-3.5" /></Button><Button variant="ghost" size="icon" className="h-7 w-7 text-destructive" onClick={() => deleteLink(l.id)}><Trash2 className="h-3.5 w-3.5" /></Button></div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

// ========== EVENTS TAB ==========
const EventsTab = () => {
  const [events, setEvents] = useState<any[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [location, setLocation] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editDate, setEditDate] = useState("");
  const [editLocation, setEditLocation] = useState("");
  const { toast } = useToast();

  useEffect(() => { fetchEvents(); }, []);
  const fetchEvents = async () => {
    const { data } = await supabase.from("events").select("*").order("created_at", { ascending: false });
    if (data) setEvents(data);
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    setSaving(true);
    let imageUrl: string | null = null;
    if (imageFile) {
      const fileName = `events/${Date.now()}-${imageFile.name.replace(/[^a-zA-Z0-9.-]/g, "_")}`;
      const { error } = await supabase.storage.from("gallery").upload(fileName, imageFile, { contentType: imageFile.type, upsert: false });
      if (error) { toast({ title: "Event image upload failed", description: error.message, variant: "destructive" }); setSaving(false); return; }
      const { data: urlData } = supabase.storage.from("gallery").getPublicUrl(fileName);
      imageUrl = urlData.publicUrl;
    }
    const { error } = await supabase.from("events").insert({ title, description: description || null, event_date: date || null, location: location || null, image_url: imageUrl });
    if (error) { toast({ title: "Could not create event", description: error.message, variant: "destructive" }); setSaving(false); return; }
    toast({ title: "Event created!" });
    setTitle(""); setDescription(""); setDate(""); setLocation(""); setImageFile(null);
    await fetchEvents();
    setSaving(false);
  };

  const saveEvent = async (id: string) => {
    const { error } = await supabase.from("events").update({ title: editTitle.trim(), description: editDescription.trim() || null, event_date: editDate ? new Date(editDate).toISOString() : null, location: editLocation.trim() || null }).eq("id", id);
    if (error) { toast({ title: "Could not update event", description: error.message, variant: "destructive" }); return; }
    setEditingId(null); toast({ title: "Event updated" }); await fetchEvents();
  };
  const deleteEvent = async (id: string) => {
    const { error } = await supabase.from("events").delete().eq("id", id);
    if (error) { toast({ title: "Could not delete event", description: error.message, variant: "destructive" }); return; }
    toast({ title: "Event deleted" }); fetchEvents();
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader><CardTitle className="text-base">Create Event</CardTitle></CardHeader>
        <CardContent>
          <form onSubmit={handleCreate} className="space-y-3">
            <Input placeholder="Event title" value={title} onChange={(e) => setTitle(e.target.value)} required />
            <Textarea placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Input type="datetime-local" value={date} onChange={(e) => setDate(e.target.value)} />
              <Input placeholder="Location" value={location} onChange={(e) => setLocation(e.target.value)} />
            </div>
            <div>
              <label className="text-sm text-muted-foreground">Event Image (optional)</label>
              <Input type="file" accept="image/*" onChange={(e) => setImageFile(e.target.files?.[0] || null)} />
            </div>
            <Button type="submit" disabled={saving}>
              {saving ? <ChapelLoader compact label="" className="mr-2" /> : <Plus className="h-4 w-4 mr-2" />}Create Event
            </Button>
          </form>
        </CardContent>
      </Card>
      <div className="space-y-2">
        {events.map((event) => (
          <Card key={event.id}>
            <CardContent className="p-3 flex items-center justify-between">
              <div className="flex-1 min-w-0">
                {editingId === event.id ? (
                  <div className="space-y-2"><Input value={editTitle} onChange={(e) => setEditTitle(e.target.value)} placeholder="Title" /><Textarea value={editDescription} onChange={(e) => setEditDescription(e.target.value)} placeholder="Description" /><Input type="datetime-local" value={editDate} onChange={(e) => setEditDate(e.target.value)} /><Input value={editLocation} onChange={(e) => setEditLocation(e.target.value)} placeholder="Location" /><div className="flex gap-2"><Button size="sm" onClick={() => saveEvent(event.id)}><Save className="h-3.5 w-3.5 mr-1" />Save</Button><Button size="sm" variant="outline" onClick={() => setEditingId(null)}>Cancel</Button></div></div>
                ) : <><p className="font-semibold text-sm">{event.title}</p><p className="text-xs text-muted-foreground">{event.event_date ? new Date(event.event_date).toLocaleDateString() : "No date"} • {event.location || "No location"}</p><p className="text-xs text-muted-foreground">{event.description}</p></>}
              </div>
              <div className="flex shrink-0"><Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => { setEditingId(event.id); setEditTitle(event.title); setEditDescription(event.description || ""); setEditDate(event.event_date ? new Date(event.event_date).toISOString().slice(0,16) : ""); setEditLocation(event.location || ""); }}><Pencil className="h-3.5 w-3.5" /></Button><Button variant="ghost" size="icon" className="h-7 w-7 text-destructive" onClick={() => deleteEvent(event.id)}><Trash2 className="h-3.5 w-3.5" /></Button></div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

// ========== CONTACT TAB ==========
const ContactTab = () => {
  const [submissions, setSubmissions] = useState<any[]>([]);
  const [loadingMessages, setLoadingMessages] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [notificationEmail, setNotificationEmail] = useState("");
  const [savingEmail, setSavingEmail] = useState(false);
  const { toast } = useToast();

  const fetchSubmissions = async () => {
    setLoadingMessages(true);
    setLoadError("");
    const { data, error } = await supabase.functions.invoke("contact-messages", { body: { action: "list" } });
    if (error || data?.error) {
      setLoadError(data?.error || "Could not load messages. Confirm this account has admin access.");
      setLoadingMessages(false);
      return;
    }
    setSubmissions(data?.submissions || []);
    setNotificationEmail(data?.notificationEmail || "");
    setLoadingMessages(false);
  };

  useEffect(() => { void fetchSubmissions(); }, []);

  const saveNotificationEmail = async () => {
    setSavingEmail(true);
    const { data, error } = await supabase.functions.invoke("contact-messages", {
      body: { action: "save-notification-email", email: notificationEmail.trim() },
    });
    if (error || data?.error) {
      toast({ title: "Could not save email", description: data?.error || error?.message, variant: "destructive" });
    } else {
      toast({ title: "Notification email updated" });
    }
    setSavingEmail(false);
  };

  const deleteMessage = async (id: string) => {
    if (!window.confirm("Permanently delete this message? This cannot be undone.")) return;
    const { data, error } = await supabase.functions.invoke("contact-messages", {
      body: { action: "delete", id },
    });
    if (error || data?.error) {
      toast({ title: "Could not delete message", description: data?.error || error?.message, variant: "destructive" });
      return;
    }
    setSubmissions((items) => items.filter((item) => item.id !== id));
    toast({ title: "Message deleted" });
  };

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader><CardTitle className="text-base">Message notification email</CardTitle></CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm text-muted-foreground">Choose any valid Gmail or other email address to receive new website messages. Resend must be configured and authorised to deliver to that address.</p>
          <div className="flex flex-col sm:flex-row gap-2">
            <Input type="email" placeholder="notification@example.com" value={notificationEmail} onChange={(e) => setNotificationEmail(e.target.value)} />
            <Button onClick={() => void saveNotificationEmail()} disabled={savingEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(notificationEmail.trim())}>
              {savingEmail ? "Saving..." : "Save email"}
            </Button>
          </div>
        </CardContent>
      </Card>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-xl font-serif font-semibold text-primary">Contact messages</h2>
          <p className="text-sm text-muted-foreground">Read and delete messages submitted through the website.</p>
        </div>
        <Button variant="outline" size="sm" onClick={() => void fetchSubmissions()} disabled={loadingMessages} aria-label="Refresh messages">
          <RefreshCw className="mr-2 h-4 w-4" />Refresh
        </Button>
      </div>
      {loadError && <p role="alert" className="text-sm text-destructive">{loadError}</p>}
      {loadingMessages ? (
        <p className="text-sm text-muted-foreground">Loading messages...</p>
      ) : submissions.length === 0 ? (
        <p className="text-sm text-muted-foreground">No messages yet.</p>
      ) : (
        <div className="space-y-3">
          {submissions.map((submission) => (
            <Card key={submission.id}>
              <CardContent className="p-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-semibold">{submission.name}</p>
                    <a className="text-sm text-primary hover:underline" href={`mailto:${submission.email}`}>{submission.email}</a>
                  </div>
                  <div className="flex items-center gap-3">
                    <time className="text-xs text-muted-foreground" dateTime={submission.created_at}>
                      {new Date(submission.created_at).toLocaleString()}
                    </time>
                    <Button variant="destructive" size="sm" onClick={() => void deleteMessage(submission.id)}>
                      <Trash2 className="h-4 w-4 mr-1" />Delete
                    </Button>
                  </div>
                </div>
                <p className="mt-3 whitespace-pre-wrap break-words text-sm text-foreground">{submission.message}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
