import React, { useState, useEffect } from 'react';
import { Calendar, Book, BookOpen, Heart } from 'lucide-react';

const App = () => {
  const [date, setDate] = useState(new Date());
  const [lectionary, setLectionary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedReading, setSelectedReading] = useState(null);

  useEffect(() => {
    fetchLectionaryData(date);
  }, [date]);

  const fetchLectionaryData = async (selectedDate) => {
    setLoading(true);
    try {
      const dayOfWeek = selectedDate.toLocaleDateString('en-US', { weekday: 'long' });
      const formatted = selectedDate.toLocaleDateString('en-US', { 
        month: 'long', 
        day: 'numeric', 
        year: 'numeric' 
      });

      const mockData = {
        date: formatted,
        dayOfWeek: dayOfWeek,
        season: 'Advent',
        week: '3rd Week of Advent',
        readings: [
          {
            type: 'Old Testament',
            reference: 'Isaiah 35:1-10',
            text: 'The wilderness and the dry land shall be glad; the desert shall rejoice and blossom like the crocus...'
          },
          {
            type: 'Psalm',
            reference: 'Psalm 146:5-10',
            text: 'Happy are those whose help is the God of Jacob, whose hope is in the LORD their God...'
          },
          {
            type: 'Epistle',
            reference: 'James 5:7-10',
            text: 'Be patient, therefore, beloved, until the coming of the Lord...'
          },
          {
            type: 'Gospel',
            reference: 'Matthew 11:2-11',
            text: 'When John heard in prison what the Messiah was doing, he sent word by his disciples...'
          }
        ],
        collect: 'Stir up your power, O Lord, and with great might come among us; and, because we are sorely hindered by our sins, let your bountiful grace and mercy speedily help and deliver us; through Jesus Christ our Lord, to whom, with you and the Holy Spirit, be honor and glory, now and forever. Amen.'
      };

      setLectionary(mockData);
    } catch (error) {
      console.error('Error fetching lectionary:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDateChange = (e) => {
    setDate(new Date(e.target.value));
    setSelectedReading(null);
  };

  const formatDateForInput = (date) => {
    return date.toISOString().split('T')[0];
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading today's readings...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <Book className="text-indigo-600" size={32} />
              <h1 className="text-3xl font-bold text-gray-800">Daily Lectionary</h1>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="text-gray-500" size={20} />
              <input
                type="date"
                value={formatDateForInput(date)}
                onChange={handleDateChange}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>
          
          <div className="border-t pt-4">
            <h2 className="text-xl font-semibold text-indigo-700">{lectionary.week}</h2>
            <p className="text-gray-600">{lectionary.date}</p>
            <p className="text-sm text-gray-500 mt-1">{lectionary.season}</p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="flex items-center gap-2 mb-3">
            <Heart className="text-rose-500" size={24} />
            <h3 className="text-xl font-semibold text-gray-800">Collect of the Day</h3>
          </div>
          <p className="text-gray-700 italic leading-relaxed">{lectionary.collect}</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {lectionary.readings.map((reading, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-lg p-6 cursor-pointer hover:shadow-xl transition-shadow"
              onClick={() => setSelectedReading(selectedReading === index ? null : index)}
            >
              <div className="flex items-center gap-2 mb-3">
                <BookOpen className="text-indigo-600" size={20} />
                <h3 className="text-lg font-semibold text-gray-800">{reading.type}</h3>
              </div>
              <p className="text-indigo-600 font-medium mb-3">{reading.reference}</p>
              
              {selectedReading === index && (
                <div className="mt-4 pt-4 border-t">
                  <p className="text-gray-700 leading-relaxed">{reading.text}</p>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedReading(null);
                    }}
                    className="mt-4 text-sm text-indigo-600 hover:text-indigo-700 font-medium"
                  >
                    Close
                  </button>
                </div>
              )}
              
              {selectedReading !== index && (
                <p className="text-gray-500 text-sm">Click to read passage</p>
              )}
            </div>
          ))}
        </div>

        <div className="mt-6 bg-indigo-50 border border-indigo-200 rounded-lg p-4">
          <p className="text-sm text-indigo-900">
            <strong>Note:</strong> This demo uses sample data. To use real lectionary data, 
            integrate the lectionary-js library with the provided calendar calculations.
          </p>
        </div>
      </div>
    </div>
  );
};

export default App;