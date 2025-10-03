import React, { useState, useMemo } from 'react';
import { TestCentre } from '../../types';
import Card from '../ui/Card';
import Input from '../ui/Input';
import Badge from '../ui/Badge';

interface TestCentreSelectorProps {
  testCentres: TestCentre[];
  selectedCentres: string[];
  onSelectionChange: (centreIds: string[]) => void;
}

const TestCentreSelector: React.FC<TestCentreSelectorProps> = ({
  testCentres,
  selectedCentres,
  onSelectionChange
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRegion, setSelectedRegion] = useState<string>('all');

  const regions = useMemo(() => {
    const regionMap = new Map<string, number>();
    testCentres.forEach(centre => {
      regionMap.set(centre.region, (regionMap.get(centre.region) || 0) + 1);
    });
    return Array.from(regionMap.entries()).map(([name, count]) => ({ name, count }));
  }, [testCentres]);

  const filteredCentres = useMemo(() => {
    return testCentres.filter(centre => {
      const matchesSearch = centre.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           centre.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           centre.postcode.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesRegion = selectedRegion === 'all' || centre.region === selectedRegion;
      return matchesSearch && matchesRegion && centre.isActive;
    });
  }, [testCentres, searchTerm, selectedRegion]);

  const handleCentreToggle = (centreId: string) => {
    const newSelection = selectedCentres.includes(centreId)
      ? selectedCentres.filter(id => id !== centreId)
      : [...selectedCentres, centreId];
    onSelectionChange(newSelection);
  };

  const handleSelectAll = () => {
    const allFilteredIds = filteredCentres.map(centre => centre.id);
    onSelectionChange([...new Set([...selectedCentres, ...allFilteredIds])]);
  };

  const handleDeselectAll = () => {
    const filteredIds = new Set(filteredCentres.map(centre => centre.id));
    onSelectionChange(selectedCentres.filter(id => !filteredIds.has(id)));
  };

  return (
    <Card>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-neutral-900">Test Centres</h2>
            <p className="text-neutral-600 mt-1">
              Select the test centres you want to monitor ({selectedCentres.length} selected)
            </p>
          </div>
          <div className="flex space-x-2 mt-4 sm:mt-0">
            <button
              onClick={handleSelectAll}
              className="text-sm text-primary-600 hover:text-primary-700 font-medium"
            >
              Select All Visible
            </button>
            <span className="text-neutral-300">|</span>
            <button
              onClick={handleDeselectAll}
              className="text-sm text-neutral-600 hover:text-neutral-700 font-medium"
            >
              Deselect All Visible
            </button>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            placeholder="Search centres, addresses, or postcodes..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            icon="bi-search"
          />
          <select
            value={selectedRegion}
            onChange={(e) => setSelectedRegion(e.target.value)}
            className="block w-full rounded-lg border-neutral-300 shadow-sm focus:border-primary-500 focus:ring-primary-500"
          >
            <option value="all">All Regions ({testCentres.length})</option>
            {regions.map(region => (
              <option key={region.name} value={region.name}>
                {region.name} ({region.count})
              </option>
            ))}
          </select>
        </div>

        {/* Region Badges */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedRegion('all')}
            className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
              selectedRegion === 'all'
                ? 'bg-primary-100 text-primary-700'
                : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
            }`}
          >
            All Regions
          </button>
          {regions.map(region => (
            <button
              key={region.name}
              onClick={() => setSelectedRegion(region.name)}
              className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                selectedRegion === region.name
                  ? 'bg-primary-100 text-primary-700'
                  : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
              }`}
            >
              {region.name} ({region.count})
            </button>
          ))}
        </div>

        {/* Test Centres Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-96 overflow-y-auto">
          {filteredCentres.length === 0 ? (
            <div className="col-span-full text-center py-8">
              <div className="bg-neutral-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="bi bi-search text-neutral-400 text-2xl"></i>
              </div>
              <h3 className="text-lg font-medium text-neutral-900 mb-2">No centres found</h3>
              <p className="text-neutral-600">Try adjusting your search or filter criteria.</p>
            </div>
          ) : (
            filteredCentres.map((centre) => (
              <label
                key={centre.id}
                className={`flex items-start space-x-3 p-4 border-2 rounded-lg cursor-pointer transition-all ${
                  selectedCentres.includes(centre.id)
                    ? 'border-primary-500 bg-primary-50'
                    : 'border-neutral-200 hover:border-neutral-300 hover:bg-neutral-50'
                }`}
              >
                <input
                  type="checkbox"
                  checked={selectedCentres.includes(centre.id)}
                  onChange={() => handleCentreToggle(centre.id)}
                  className="mt-1 rounded border-neutral-300 text-primary-600 focus:ring-primary-500"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2 mb-1">
                    <h3 className="font-medium text-neutral-900 truncate">{centre.name}</h3>
                    <Badge variant="secondary" size="sm">{centre.region}</Badge>
                  </div>
                  <p className="text-sm text-neutral-600 truncate">{centre.address}</p>
                  <p className="text-sm text-neutral-500">{centre.postcode}</p>
                </div>
                <div className="flex-shrink-0">
                  <i className="bi bi-geo-alt text-neutral-400"></i>
                </div>
              </label>
            ))
          )}
        </div>

        {filteredCentres.length > 0 && (
          <div className="text-sm text-neutral-500 text-center">
            Showing {filteredCentres.length} of {testCentres.length} test centres
          </div>
        )}
      </div>
    </Card>
  );
};

export default TestCentreSelector;
