import React from 'react';
import { CATEGORIES } from '../data/constants';
import { 
  FileText, 
  Calendar, 
  Coffee, 
  BookOpen, 
  Briefcase, 
  AlertTriangle,
  Layers
} from 'lucide-react';

const iconMap = {
  FileText: FileText,
  Calendar: Calendar,
  Coffee: Coffee,
  BookOpen: BookOpen,
  Briefcase: Briefcase,
  AlertTriangle: AlertTriangle,
};

export default function CategoryFilter({ selectedCategory, onSelectCategory }) {
  return (
    <div className="category-chips-wrap">
      {CATEGORIES.map((cat) => {
        const isActive = selectedCategory === cat.id;
        const IconComponent = cat.icon ? iconMap[cat.icon] : Layers;

        return (
          <button
            key={cat.id}
            className={`category-chip ${isActive ? 'active' : ''}`}
            onClick={() => onSelectCategory(cat.id)}
          >
            {IconComponent && <IconComponent size={14} />}
            <span>{cat.label}</span>
          </button>
        );
      })}
    </div>
  );
}
