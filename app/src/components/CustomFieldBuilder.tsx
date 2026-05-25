import { useState } from 'react';
import { Plus, X, Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';

export interface CustomField {
  key: string;
  label: string;
  type: 'text' | 'textarea' | 'number' | 'date' | 'select' | 'url';
  options?: string[];
  required?: boolean;
}

interface CustomFieldBuilderProps {
  fields: Record<string, string>;
  schema?: CustomField[];
  onChangeFields: (fields: Record<string, string>) => void;
  onChangeSchema?: (schema: CustomField[]) => void;
}

export default function CustomFieldBuilder({ fields, schema = [], onChangeFields, onChangeSchema }: CustomFieldBuilderProps) {
  const [showEditor, setShowEditor] = useState(false);
  const [newField, setNewField] = useState<CustomField>({ key: '', label: '', type: 'text' });
  const [newOption, setNewOption] = useState('');

  const handleAddSchemaField = () => {
    if (!newField.key || !newField.label) return;
    if (schema.find(f => f.key === newField.key)) return;
    const updated = [...schema, { ...newField }];
    onChangeSchema?.(updated);
    setNewField({ key: '', label: '', type: 'text' });
  };

  const handleRemoveSchemaField = (key: string) => {
    const updated = schema.filter(f => f.key !== key);
    onChangeSchema?.(updated);
    const newFields = { ...fields };
    delete newFields[key];
    onChangeFields(newFields);
  };

  const handleFieldChange = (key: string, value: string) => {
    onChangeFields({ ...fields, [key]: value });
  };

  const addOption = () => {
    if (!newOption) return;
    setNewField({ ...newField, options: [...(newField.options || []), newOption] });
    setNewOption('');
  };

  return (
    <div className="border border-gray-200 rounded-xl p-4 space-y-4">
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
          <Settings className="w-4 h-4 text-warm-gold" /> Custom Fields
        </label>
        <button
          type="button"
          onClick={() => setShowEditor(!showEditor)}
          className="text-xs text-warm-gold hover:text-warm-gold/80 font-medium"
        >
          {showEditor ? 'Done' : 'Edit Schema'}
        </button>
      </div>

      {/* Schema Editor */}
      {showEditor && (
        <div className="bg-gray-50 rounded-lg p-3 space-y-3">
          <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Define Fields</div>
          {schema.length === 0 && (
            <p className="text-xs text-gray-400 italic">No custom fields defined yet.</p>
          )}
          {schema.map((field) => (
            <div key={field.key} className="flex items-center gap-2 bg-white rounded-lg p-2 border border-gray-100">
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium truncate">{field.label}</div>
                <div className="text-xs text-gray-400">{field.key} · {field.type}{field.required ? ' · required' : ''}</div>
              </div>
              <button
                type="button"
                onClick={() => handleRemoveSchemaField(field.key)}
                className="p-1 hover:bg-red-50 text-red-400 rounded transition-colors"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          ))}

          <div className="space-y-2 pt-2 border-t border-gray-200">
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                placeholder="Key (e.g. location_notes)"
                value={newField.key}
                onChange={e => setNewField({ ...newField, key: e.target.value.toLowerCase().replace(/\s+/g, '_') })}
                className="px-2 py-1.5 border rounded-lg text-sm"
              />
              <input
                type="text"
                placeholder="Label (e.g. Location Notes)"
                value={newField.label}
                onChange={e => setNewField({ ...newField, label: e.target.value })}
                className="px-2 py-1.5 border rounded-lg text-sm"
              />
            </div>
            <div className="flex gap-2">
              <select
                value={newField.type}
                onChange={e => setNewField({ ...newField, type: e.target.value as CustomField['type'], options: e.target.value === 'select' ? [] : undefined })}
                className="px-2 py-1.5 border rounded-lg text-sm"
              >
                <option value="text">Text</option>
                <option value="textarea">Textarea</option>
                <option value="number">Number</option>
                <option value="date">Date</option>
                <option value="url">URL</option>
                <option value="select">Dropdown</option>
              </select>
              <label className="flex items-center gap-1 text-sm px-2">
                <input
                  type="checkbox"
                  checked={newField.required || false}
                  onChange={e => setNewField({ ...newField, required: e.target.checked })}
                /> Required
              </label>
            </div>

            {newField.type === 'select' && (
              <div className="space-y-2">
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Add option"
                    value={newOption}
                    onChange={e => setNewOption(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addOption())}
                    className="flex-1 px-2 py-1.5 border rounded-lg text-sm"
                  />
                  <Button type="button" variant="outline" size="sm" onClick={addOption}>
                    <Plus className="w-3 h-3" />
                  </Button>
                </div>
                {newField.options?.map((opt, i) => (
                  <span key={i} className="inline-flex items-center gap-1 text-xs bg-warm-gold/10 text-warm-gold px-2 py-1 rounded-full mr-1">
                    {opt}
                    <button type="button" onClick={() => setNewField({ ...newField, options: newField.options?.filter((_, j) => j !== i) })}>
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            )}

            <Button type="button" variant="outline" size="sm" onClick={handleAddSchemaField} disabled={!newField.key || !newField.label}>
              <Plus className="w-3 h-3 mr-1" /> Add Field
            </Button>
          </div>
        </div>
      )}

      {/* Field Values */}
      <div className="grid md:grid-cols-2 gap-4">
        {schema.map((field) => (
          <div key={field.key}>
            <label className="text-xs font-medium text-gray-600 mb-1 block">
              {field.label}
              {field.required && <span className="text-danish-red ml-0.5">*</span>}
            </label>
            {field.type === 'textarea' ? (
              <textarea
                value={fields[field.key] || ''}
                onChange={e => handleFieldChange(field.key, e.target.value)}
                className="w-full px-3 py-2 border rounded-lg text-sm min-h-[80px]"
                placeholder={field.label}
              />
            ) : field.type === 'select' ? (
              <select
                value={fields[field.key] || ''}
                onChange={e => handleFieldChange(field.key, e.target.value)}
                className="w-full px-3 py-2 border rounded-lg text-sm"
              >
                <option value="">Select...</option>
                {field.options?.map(opt => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            ) : (
              <input
                type={field.type}
                value={fields[field.key] || ''}
                onChange={e => handleFieldChange(field.key, e.target.value)}
                className="w-full px-3 py-2 border rounded-lg text-sm"
                placeholder={field.label}
                required={field.required}
              />
            )}
          </div>
        ))}
        {schema.length === 0 && !showEditor && (
          <p className="text-xs text-gray-400 italic col-span-2">No custom fields defined. Click "Edit Schema" to add fields.</p>
        )}
      </div>
    </div>
  );
}
