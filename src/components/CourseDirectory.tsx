import { useState, useMemo } from 'react';
import { Course } from '../types';
import { 
  Search, 
  MapPin, 
  Layers, 
  GraduationCap, 
  Clock, 
  Sparkles, 
  Filter, 
  RefreshCw, 
  Star,
  LayoutGrid,
  ListCollapse,
  HeartHandshake,
  Briefcase
} from 'lucide-react';

interface CourseDirectoryProps {
  courses: Course[];
  selectedDistrict: string;
  onSelectDistrict: (district: string) => void;
  onRegisterInterest: (course: Course) => void;
}

export default function CourseDirectory({
  courses,
  selectedDistrict,
  onSelectDistrict,
  onRegisterInterest
}: CourseDirectoryProps) {
  const [selectedSector, setSelectedSector] = useState<string>("");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [viewMode, setViewMode] = useState<'table' | 'grid'>('table');

  // Gather unique sectors for dropdown filter
  const uniqueSectors = useMemo(() => {
    const sectors = new Set<string>();
    courses.forEach(c => {
      if (c.sector) sectors.add(c.sector);
    });
    return Array.from(sectors).sort();
  }, [courses]);

  // Compute filtered courses
  const filteredCourses = useMemo(() => {
    return courses.filter(course => {
      const matchesDistrict = !selectedDistrict || course.district.toLowerCase() === selectedDistrict.toLowerCase();
      const matchesSector = !selectedSector || course.sector.toLowerCase() === selectedSector.toLowerCase();
      
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch = !query || 
        course.jobRole.toLowerCase().includes(query) ||
        course.institutionName.toLowerCase().includes(query) ||
        course.address.toLowerCase().includes(query) ||
        course.qpCode.toLowerCase().includes(query) ||
        course.sector.toLowerCase().includes(query) ||
        course.district.toLowerCase().includes(query);

      return matchesDistrict && matchesSector && matchesSearch;
    });
  }, [courses, selectedDistrict, selectedSector, searchQuery]);

  const generalCourses = useMemo(
    () => filteredCourses.filter(c => c.sNo < 25),
    [filteredCourses]
  );

  const caregivingCourses = useMemo(
    () => filteredCourses.filter(c => c.sNo >= 25 && c.sNo <= 54),
    [filteredCourses]
  );

  const clearAllFilters = () => {
    onSelectDistrict("");
    setSelectedSector("");
    setSearchQuery("");
  };

  return (
    <div className="space-y-5" id="course-directory-root">
      
      {/* Search & Filter bar with "High Density" flat borders and label layouts */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Filter className="w-4.5 h-4.5 text-[#0e5774]" />
            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">
              Filter Course Directory
            </h3>
          </div>
          
          {/* View Mode Toggle Switch */}
          <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-lg">
            <button
              onClick={() => setViewMode('table')}
              className={`px-2.5 py-1 rounded text-xs font-semibold flex items-center gap-1 transition-all ${viewMode === 'table' ? 'bg-[#0e5774] text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'}`}
              title="High Density Table Layout"
              id="view-mode-table"
            >
              <ListCollapse className="w-3.5 h-3.5" />
              Table View
            </button>
            <button
              onClick={() => setViewMode('grid')}
              className={`px-2.5 py-1 rounded text-xs font-semibold flex items-center gap-1 transition-all ${viewMode === 'grid' ? 'bg-[#0e5774] text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'}`}
              title="Dynamic Card Grid Layout"
              id="view-mode-grid"
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              Grid View
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          
          {/* Search bar */}
          <div className="md:col-span-6 flex flex-col gap-1">
            <span className="text-[10px] font-extrabold text-[#0e5774] uppercase tracking-wider">
              Job Role / Keyword Search
            </span>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search job roles, centers, QP codes, addresses..."
                className="w-full pl-9 pr-4 py-2 bg-slate-50 hover:bg-slate-100/50 focus:bg-white rounded border border-slate-200 text-xs focus:outline-none focus:ring-1 focus:ring-[#0e5774] transition-all"
                id="course-search-input"
              />
            </div>
          </div>

          {/* District Dropdown */}
          <div className="md:col-span-3 flex flex-col gap-1">
            <span className="text-[10px] font-extrabold text-[#0e5774] uppercase tracking-wider">
              Select District
            </span>
            <select
              value={selectedDistrict}
              onChange={(e) => onSelectDistrict(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 hover:bg-slate-100/50 focus:bg-white rounded border border-slate-200 text-xs focus:outline-none focus:ring-1 focus:ring-[#0e5774] transition-all cursor-pointer font-medium text-slate-700"
              id="district-dropdown"
            >
              <option value="">All Districts ({courses.length})</option>
              {Array.from(new Set(courses.map(c => c.district))).sort().map(dist => (
                <option key={dist} value={dist}>{dist}</option>
              ))}
            </select>
          </div>

          {/* Sector Dropdown */}
          <div className="md:col-span-3 flex flex-col gap-1">
            <span className="text-[10px] font-extrabold text-[#0e5774] uppercase tracking-wider">
              Training Sector
            </span>
            <select
              value={selectedSector}
              onChange={(e) => setSelectedSector(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 hover:bg-slate-100/50 focus:bg-white rounded border border-slate-200 text-xs focus:outline-none focus:ring-1 focus:ring-[#0e5774] transition-all cursor-pointer font-medium text-slate-700"
              id="sector-dropdown"
            >
              <option value="">All Sectors ({uniqueSectors.length})</option>
              {uniqueSectors.map(sec => (
                <option key={sec} value={sec}>{sec}</option>
              ))}
            </select>
          </div>

        </div>

        {/* Selected Filters Chips */}
        {(selectedDistrict || selectedSector || searchQuery) && (
          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-200 text-[11px]">
            <div className="flex flex-wrap gap-2 items-center">
              <span className="text-slate-500 font-bold">Active Filters:</span>
              
              {selectedDistrict && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded bg-sky-50 text-[#0e5774] border border-sky-200/50 font-semibold">
                  District: {selectedDistrict}
                  <button onClick={() => onSelectDistrict("")} className="hover:text-red-500 ml-1 font-bold">×</button>
                </span>
              )}

              {selectedSector && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded bg-teal-50 text-teal-800 border border-teal-200/50 font-semibold">
                  Sector: {selectedSector}
                  <button onClick={() => setSelectedSector("")} className="hover:text-red-500 ml-1 font-bold">×</button>
                </span>
              )}

              {searchQuery && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200/50 font-semibold">
                  Keyword: "{searchQuery}"
                  <button onClick={() => setSearchQuery("")} className="hover:text-red-500 ml-1 font-bold">×</button>
                </span>
              )}
            </div>

            <button
              onClick={clearAllFilters}
              className="flex items-center gap-1 text-[#0e5774] hover:text-[#177ba3] font-bold transition-colors"
              id="reset-filters-chip-btn"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Reset Filters
            </button>
          </div>
        )}
      </div>

      {/* Directory Counts Banner */}
      <div className="flex items-center justify-between px-1">
        <p className="text-xs text-slate-500">
          Showing <span className="font-bold text-slate-800">{filteredCourses.length}</span> programs out of <span className="font-bold text-slate-800">{courses.length}</span> published listings
        </p>
        {filteredCourses.length > 0 && (
          <span className="text-[10px] font-extrabold text-[#0e5774] bg-[#f0f7f9] px-2.5 py-0.5 rounded border border-[#0e5774]/20 flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-amber-500 animate-pulse" />
            Verified PMKVY 4.0 Status
          </span>
        )}
      </div>

      {/* Courses Display Grid / Table */}
      {filteredCourses.length > 0 ? (
        <div className="space-y-8">
          {/* General Skill Courses Section (S.No 1 - 24) */}
          {generalCourses.length > 0 && (
            <section className="space-y-3" id="general-courses-section">
              <div className="flex flex-wrap items-center justify-between gap-2 border-l-4 border-[#0e5774] pl-3 py-1.5 bg-white rounded-r-lg border border-slate-200/80 pr-4">
                <div className="flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-[#0e5774]" />
                  <div>
                    <h3 className="text-sm font-black text-slate-800 uppercase tracking-wide">
                      Technical & Skill Courses under PMKVY
                    </h3>
                    <p className="text-[11px] text-slate-500 font-medium">
                      Construction, Hospitality, Retail, Logistics, Electronics & Wellness Programs (S.No 1–24)
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-extrabold text-[#0e5774] bg-[#f0f7f9] px-2.5 py-0.5 rounded border border-[#0e5774]/20">
                    {generalCourses.length} {generalCourses.length === 1 ? 'Course' : 'Courses'}
                  </span>
                  {caregivingCourses.length > 0 && (
                    <a
                      href="#caregiving-courses-section"
                      className="text-[11px] font-bold text-teal-700 hover:text-teal-900 underline underline-offset-2"
                    >
                      Jump to Caregiving Courses ↓
                    </a>
                  )}
                </div>
              </div>

              {viewMode === 'table' ? (
                <div className="table-container bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm overflow-x-auto" id="general-table-container">
                  <table className="min-w-full text-xs">
                    <thead>
                      <tr className="bg-slate-100 border-b-2 border-slate-200">
                        <th className="px-3 py-2.5 text-left font-extrabold text-[#0e5774] w-12">S.No</th>
                        <th className="px-3 py-2.5 text-left font-extrabold text-[#0e5774] w-28">District</th>
                        <th className="px-3 py-2.5 text-left font-extrabold text-[#0e5774]">Institution Name</th>
                        <th className="px-3 py-2.5 text-left font-extrabold text-[#0e5774] w-48">Sector</th>
                        <th className="px-3 py-2.5 text-left font-extrabold text-[#0e5774]">Job Role</th>
                        <th className="px-3 py-2.5 text-center font-extrabold text-[#0e5774] w-28">Duration</th>
                        <th className="px-3 py-2.5 text-right font-extrabold text-[#0e5774] w-32">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {generalCourses.map((course) => (
                        <tr
                          key={course.sNo}
                          className="border-b border-slate-100 hover:bg-[#f0f7f9]/60 transition-colors"
                          id={`table-row-${course.sNo}`}
                        >
                          <td className="px-3 py-2 font-mono font-bold text-slate-500">{course.sNo}</td>
                          <td className="px-3 py-2">
                            <span className="font-extrabold text-slate-700 tracking-wide uppercase text-[10px]">
                              {course.district}
                            </span>
                          </td>
                          <td className="px-3 py-2">
                            <div className="font-bold text-slate-800 leading-normal">{course.institutionName}</div>
                            <div className="text-[10px] text-slate-500 leading-snug mt-0.5">{course.address}</div>
                          </td>
                          <td className="px-3 py-2">
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-600 border border-slate-200">
                              {course.sector}
                            </span>
                          </td>
                          <td className="px-3 py-2">
                            <div>
                              <div className="font-extrabold text-slate-800">{course.jobRole}</div>
                              <div className="text-[10px] text-slate-500 font-medium mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5">
                                <span className="font-mono font-semibold text-[#0e5774]">{course.qpCode}</span>
                                <span>•</span>
                                <span>{course.level}</span>
                                <span>•</span>
                                <span>Ver {course.version}</span>
                              </div>
                            </div>
                          </td>
                          <td className="px-3 py-2 text-center whitespace-nowrap">
                            <span className="font-bold text-slate-800 bg-amber-500/10 text-[#0e5774] px-1.5 py-0.5 rounded text-[10px] border border-[#facc15]/30">
                              {course.durationHours} Hrs
                            </span>
                          </td>
                          <td className="px-3 py-2 text-right">
                            <div className="flex items-center justify-end">
                              <button
                                onClick={() => onRegisterInterest(course)}
                                className="px-2.5 py-1 rounded bg-[#0e5774] hover:bg-[#177ba3] text-white text-[10px] font-black tracking-wide uppercase shadow-xs transition-all flex items-center gap-1"
                                id={`apply-btn-${course.sNo}`}
                              >
                                <Star className="w-3 h-3 fill-amber-300 text-amber-300" />
                                Enquire
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5" id="general-cards-grid">
                  {generalCourses.map((course) => (
                    <div
                      key={course.sNo}
                      className="bg-white rounded-xl border border-slate-200 shadow-xs hover:shadow-sm hover:border-[#0e5774]/30 transition-all p-5 flex flex-col justify-between relative group overflow-hidden"
                      id={`course-card-${course.sNo}`}
                    >
                      <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#0e5774]" />
                      <div>
                        <div className="flex items-start justify-between gap-4 mb-3">
                          <span className="text-xs font-bold text-slate-400 font-mono bg-slate-50 px-2 py-0.5 rounded border border-slate-100">
                            S.No {course.sNo}
                          </span>
                          <span className="inline-flex items-center gap-1 text-[10px] font-extrabold px-2 py-0.5 rounded bg-slate-100 text-slate-700 uppercase tracking-wider border border-slate-200">
                            <Layers className="w-3 h-3 text-[#0e5774]" />
                            {course.sector}
                          </span>
                        </div>
                        <h3 className="text-md font-extrabold text-slate-800 leading-snug mb-1.5 group-hover:text-[#0e5774] transition-colors">
                          {course.jobRole}
                        </h3>
                        <div className="space-y-1 mt-2">
                          <p className="text-xs text-slate-600 flex items-start gap-1.5 leading-relaxed">
                            <MapPin className="w-3.5 h-3.5 text-[#0e5774] shrink-0 mt-0.5" />
                            <span>
                              <span className="font-bold text-slate-800 block text-xs">{course.institutionName}</span>
                              <span className="text-[11px] text-slate-500 block leading-snug mt-0.5">{course.address}</span>
                              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block mt-1">
                                District: <span className="font-extrabold text-slate-700">{course.district}</span>
                              </span>
                            </span>
                          </p>
                        </div>
                        <div className="grid grid-cols-2 gap-2 mt-3.5 text-[11px] font-semibold">
                          <div className="bg-slate-50 px-2.5 py-1.5 rounded flex items-center gap-1.5 border border-slate-200/50">
                            <Clock className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                            <div>
                              <span className="block text-[8px] text-slate-400 font-extrabold uppercase tracking-wider">Total Hours</span>
                              <span className="text-slate-700 font-bold">{course.durationHours} Hours</span>
                            </div>
                          </div>
                          <div className="bg-slate-50 px-2.5 py-1.5 rounded flex items-center gap-1.5 border border-slate-200/50">
                            <GraduationCap className="w-3.5 h-3.5 text-sky-500 shrink-0" />
                            <div>
                              <span className="block text-[8px] text-slate-400 font-extrabold uppercase tracking-wider">NSQF Level / Ver</span>
                              <span className="text-slate-700 font-bold">{course.level} (v{course.version})</span>
                            </div>
                          </div>
                        </div>
                        <div className="mt-3 px-2.5 py-1.5 bg-[#0e5774]/5 rounded border border-[#0e5774]/10 text-[11px] flex items-center justify-between">
                          <span className="font-bold text-[#0e5774]">QP Code:</span>
                          <span className="font-mono font-bold text-slate-700">{course.qpCode}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 mt-4 pt-3 border-t border-slate-100">
                        <button
                          onClick={() => onRegisterInterest(course)}
                          className="w-full px-4 py-2 rounded bg-[#0e5774] hover:bg-[#177ba3] text-white text-xs font-bold shadow-xs hover:shadow-sm transition-all flex items-center justify-center gap-1.5"
                          id={`apply-btn-${course.sNo}`}
                        >
                          <Star className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
                          Enquire Now
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}

          {/* Caregiving Courses under PMKVY Section (S.No 25 - 54) */}
          {caregivingCourses.length > 0 && (
            <section className="space-y-3 scroll-mt-24" id="caregiving-courses-section">
              <div className="flex flex-wrap items-center justify-between gap-2 border-l-4 border-teal-600 pl-3 py-2 bg-teal-50/60 rounded-r-lg border border-teal-200/80 pr-4">
                <div className="flex items-center gap-2.5">
                  <div className="p-1.5 bg-teal-600 text-white rounded-md shrink-0">
                    <HeartHandshake className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-black text-teal-950 uppercase tracking-wide">
                      Caregiving Courses under PMKVY
                    </h3>
                    <p className="text-[11px] text-teal-800/80 font-medium">
                      Healthcare, Geriatric, Palliative, Emergency & Home Caregiver Programs across Nursing Colleges & Hospitals (S.No 25–54)
                    </p>
                  </div>
                </div>
                <span className="text-[11px] font-extrabold text-teal-800 bg-white px-2.5 py-0.5 rounded border border-teal-200">
                  {caregivingCourses.length} {caregivingCourses.length === 1 ? 'Course' : 'Courses'}
                </span>
              </div>

              {viewMode === 'table' ? (
                <div className="table-container bg-white border border-teal-200/80 rounded-xl overflow-hidden shadow-sm overflow-x-auto" id="caregiving-table-container">
                  <table className="min-w-full text-xs">
                    <thead>
                      <tr className="bg-teal-50/80 border-b-2 border-teal-200/80">
                        <th className="px-3 py-2.5 text-left font-extrabold text-teal-900 w-12">S.No</th>
                        <th className="px-3 py-2.5 text-left font-extrabold text-teal-900 w-28">District</th>
                        <th className="px-3 py-2.5 text-left font-extrabold text-teal-900">Institution Name</th>
                        <th className="px-3 py-2.5 text-left font-extrabold text-teal-900 w-48">Sector</th>
                        <th className="px-3 py-2.5 text-left font-extrabold text-teal-900">Job Role</th>
                        <th className="px-3 py-2.5 text-center font-extrabold text-teal-900 w-28">Duration</th>
                        <th className="px-3 py-2.5 text-right font-extrabold text-teal-900 w-32">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {caregivingCourses.map((course) => (
                        <tr
                          key={course.sNo}
                          className="border-b border-slate-100 hover:bg-teal-50/40 transition-colors"
                          id={`table-row-${course.sNo}`}
                        >
                          <td className="px-3 py-2 font-mono font-bold text-slate-500">{course.sNo}</td>
                          <td className="px-3 py-2">
                            <span className="font-extrabold text-slate-700 tracking-wide uppercase text-[10px]">
                              {course.district}
                            </span>
                          </td>
                          <td className="px-3 py-2">
                            <div className="font-bold text-slate-800 leading-normal">{course.institutionName}</div>
                            <div className="text-[10px] text-slate-500 leading-snug mt-0.5">{course.address}</div>
                          </td>
                          <td className="px-3 py-2">
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-teal-50 text-teal-800 border border-teal-200/70">
                              {course.sector}
                            </span>
                          </td>
                          <td className="px-3 py-2">
                            <div>
                              <div className="font-extrabold text-slate-800">{course.jobRole}</div>
                              <div className="text-[10px] text-slate-500 font-medium mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5">
                                <span className="font-mono font-semibold text-teal-700">{course.qpCode}</span>
                                <span>•</span>
                                <span>{course.level}</span>
                                <span>•</span>
                                <span>Ver {course.version}</span>
                              </div>
                            </div>
                          </td>
                          <td className="px-3 py-2 text-center whitespace-nowrap">
                            <span className="font-bold bg-amber-500/10 text-[#0e5774] px-1.5 py-0.5 rounded text-[10px] border border-[#facc15]/30">
                              {course.durationHours} Hrs
                            </span>
                          </td>
                          <td className="px-3 py-2 text-right">
                            <div className="flex items-center justify-end">
                              <button
                                onClick={() => onRegisterInterest(course)}
                                className="px-2.5 py-1 rounded bg-teal-700 hover:bg-teal-800 text-white text-[10px] font-black tracking-wide uppercase shadow-xs transition-all flex items-center gap-1"
                                id={`apply-btn-${course.sNo}`}
                              >
                                <Star className="w-3 h-3 fill-amber-300 text-amber-300" />
                                Enquire
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5" id="caregiving-cards-grid">
                  {caregivingCourses.map((course) => (
                    <div
                      key={course.sNo}
                      className="bg-white rounded-xl border border-teal-200/80 shadow-xs hover:shadow-sm hover:border-teal-600/40 transition-all p-5 flex flex-col justify-between relative group overflow-hidden"
                      id={`course-card-${course.sNo}`}
                    >
                      <div className="absolute left-0 top-0 bottom-0 w-1 bg-teal-600" />
                      <div>
                        <div className="flex items-start justify-between gap-4 mb-3">
                          <span className="text-xs font-bold text-slate-400 font-mono bg-slate-50 px-2 py-0.5 rounded border border-slate-100">
                            S.No {course.sNo}
                          </span>
                          <span className="inline-flex items-center gap-1 text-[10px] font-extrabold px-2 py-0.5 rounded bg-teal-50 text-teal-800 uppercase tracking-wider border border-teal-200/70">
                            <Layers className="w-3 h-3 text-teal-700" />
                            {course.sector}
                          </span>
                        </div>
                        <h3 className="text-md font-extrabold text-slate-800 leading-snug mb-1.5 group-hover:text-teal-800 transition-colors">
                          {course.jobRole}
                        </h3>
                        <div className="space-y-1 mt-2">
                          <p className="text-xs text-slate-600 flex items-start gap-1.5 leading-relaxed">
                            <MapPin className="w-3.5 h-3.5 text-teal-700 shrink-0 mt-0.5" />
                            <span>
                              <span className="font-bold text-slate-800 block text-xs">{course.institutionName}</span>
                              <span className="text-[11px] text-slate-500 block leading-snug mt-0.5">{course.address}</span>
                              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block mt-1">
                                District: <span className="font-extrabold text-slate-700">{course.district}</span>
                              </span>
                            </span>
                          </p>
                        </div>
                        <div className="grid grid-cols-2 gap-2 mt-3.5 text-[11px] font-semibold">
                          <div className="bg-slate-50 px-2.5 py-1.5 rounded flex items-center gap-1.5 border border-slate-200/50">
                            <Clock className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                            <div>
                              <span className="block text-[8px] text-slate-400 font-extrabold uppercase tracking-wider">Total Hours</span>
                              <span className="text-slate-700 font-bold">{course.durationHours} Hours</span>
                            </div>
                          </div>
                          <div className="bg-slate-50 px-2.5 py-1.5 rounded flex items-center gap-1.5 border border-slate-200/50">
                            <GraduationCap className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                            <div>
                              <span className="block text-[8px] text-slate-400 font-extrabold uppercase tracking-wider">NSQF Level / Ver</span>
                              <span className="text-slate-700 font-bold">{course.level} (v{course.version})</span>
                            </div>
                          </div>
                        </div>
                        <div className="mt-3 px-2.5 py-1.5 bg-teal-50/70 rounded border border-teal-200/70 text-[11px] flex items-center justify-between">
                          <span className="font-bold text-teal-800">QP Code:</span>
                          <span className="font-mono font-bold text-slate-700">{course.qpCode}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 mt-4 pt-3 border-t border-slate-100">
                        <button
                          onClick={() => onRegisterInterest(course)}
                          className="w-full px-4 py-2 rounded bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold shadow-xs hover:shadow-sm transition-all flex items-center justify-center gap-1.5"
                          id={`apply-btn-${course.sNo}`}
                        >
                          <Star className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
                          Enquire Now
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}
        </div>
      ) : (
        /* Empty State */
        <div className="text-center py-16 bg-white rounded-xl border border-slate-200 shadow-xs max-w-lg mx-auto px-6 space-y-4" id="empty-state-view">
          <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center mx-auto border border-slate-200">
            <Search className="w-6 h-6 text-slate-400" />
          </div>
          <h4 className="text-sm font-bold text-slate-800 uppercase tracking-wide">No Matching Programs</h4>
          <p className="text-xs text-slate-500 leading-relaxed">
            We couldn't find any PMKVY 4.0 courses matching your selected combination of District, Skill Sector, or Keyword. 
          </p>
          <button
            onClick={clearAllFilters}
            className="px-4 py-2 bg-[#0e5774] hover:bg-[#177ba3] text-white text-xs font-bold rounded transition-all"
            id="empty-state-reset-btn"
          >
            Reset Filters & View All
          </button>
        </div>
      )}

    </div>
  );
}
