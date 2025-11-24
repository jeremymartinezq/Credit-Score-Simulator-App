import { useState } from 'react';
import { Download, FileText, Table, X } from 'lucide-react';
import jsPDF from 'jspdf';
import 'jspdf-autotable';

export const ExportReports = ({ 
  score, 
  scoreChange, 
  utilization, 
  paymentHistory, 
  accountAge, 
  inquiries,
  result,
  isOpen, 
  onClose 
}) => {
  const [exporting, setExporting] = useState(false);
  
  if (!isOpen) return null;
  
  const exportToPDF = () => {
    setExporting(true);
    
    try {
      const doc = new jsPDF();
      const pageWidth = doc.internal.pageSize.getWidth();
      
      // Header
      doc.setFillColor(14, 165, 233);
      doc.rect(0, 0, pageWidth, 40, 'F');
      
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(24);
      doc.setFont(undefined, 'bold');
      doc.text('Credit Score Report', pageWidth / 2, 25, { align: 'center' });
      
      doc.setFontSize(10);
      doc.setFont(undefined, 'normal');
      doc.text(`Generated on ${new Date().toLocaleDateString()}`, pageWidth / 2, 33, { align: 'center' });
      
      // Reset text color
      doc.setTextColor(0, 0, 0);
      
      // Credit Score Summary
      doc.setFontSize(16);
      doc.setFont(undefined, 'bold');
      doc.text('Credit Score Summary', 14, 55);
      
      doc.setFontSize(48);
      doc.setTextColor(14, 165, 233);
      doc.text(score.toString(), 14, 80);
      
      doc.setFontSize(12);
      doc.setTextColor(100, 116, 139);
      const scoreLabel = score >= 800 ? 'Exceptional' : 
                         score >= 740 ? 'Very Good' : 
                         score >= 670 ? 'Good' : 
                         score >= 580 ? 'Fair' : 'Poor';
      doc.text(scoreLabel, 14, 90);
      
      if (scoreChange !== 0) {
        doc.setTextColor(scoreChange > 0 ? 34 : 220, scoreChange > 0 ? 197 : 38, scoreChange > 0 ? 94 : 38);
        doc.setFontSize(14);
        doc.text(`${scoreChange > 0 ? '+' : ''}${scoreChange} points`, 14, 100);
      }
      
      // Credit Factors Table
      doc.setTextColor(0, 0, 0);
      doc.autoTable({
        startY: 110,
        head: [['Factor', 'Value', 'Impact']],
        body: [
          ['Credit Utilization', `${utilization}%`, utilization <= 30 ? 'Good' : 'Needs Improvement'],
          ['Payment History', `${paymentHistory}%`, paymentHistory >= 95 ? 'Excellent' : 'Fair'],
          ['Credit Age', `${Math.floor(accountAge/12)}y ${accountAge%12}m`, accountAge >= 84 ? 'Good' : 'Building'],
          ['Hard Inquiries', inquiries.toString(), inquiries <= 2 ? 'Good' : 'High'],
        ],
        theme: 'grid',
        headStyles: { fillColor: [14, 165, 233] },
      });
      
      // Score Range Reference
      const finalY = doc.lastAutoTable.finalY + 10;
      doc.setFontSize(14);
      doc.setFont(undefined, 'bold');
      doc.text('Credit Score Ranges', 14, finalY);
      
      doc.autoTable({
        startY: finalY + 5,
        head: [['Range', 'Score', 'Description']],
        body: [
          ['Exceptional', '800-850', 'Best rates and terms available'],
          ['Very Good', '740-799', 'Better than average rates'],
          ['Good', '670-739', 'Approved for most loans'],
          ['Fair', '580-669', 'Some lenders may approve'],
          ['Poor', '300-579', 'Difficult to get approved'],
        ],
        theme: 'striped',
        headStyles: { fillColor: [100, 116, 139] },
      });
      
      // Insights
      if (result && result.insights) {
        const insightY = doc.lastAutoTable.finalY + 10;
        doc.setFontSize(14);
        doc.setFont(undefined, 'bold');
        doc.text('Key Insights', 14, insightY);
        
        doc.setFontSize(10);
        doc.setFont(undefined, 'normal');
        doc.setTextColor(0, 0, 0);
        const splitInsights = doc.splitTextToSize(result.insights, pageWidth - 28);
        doc.text(splitInsights, 14, insightY + 8);
      }
      
      // Footer
      const footerY = doc.internal.pageSize.getHeight() - 20;
      doc.setFontSize(8);
      doc.setTextColor(100, 116, 139);
      doc.text('This is a simulation for educational purposes only.', pageWidth / 2, footerY, { align: 'center' });
      doc.text('Smart Credit Score Simulator', pageWidth / 2, footerY + 5, { align: 'center' });
      
      // Save
      doc.save(`credit-score-report-${score}.pdf`);
    } catch (error) {
      console.error('PDF Export Error:', error);
      alert('Failed to export PDF. Please try again.');
    } finally {
      setExporting(false);
    }
  };
  
  const exportToCSV = () => {
    setExporting(true);
    
    try {
      const csvData = [
        ['Credit Score Report'],
        ['Generated', new Date().toLocaleString()],
        [''],
        ['CREDIT SCORE SUMMARY'],
        ['Current Score', score],
        ['Score Change', scoreChange > 0 ? `+${scoreChange}` : scoreChange],
        ['Score Rating', score >= 800 ? 'Exceptional' : score >= 740 ? 'Very Good' : score >= 670 ? 'Good' : score >= 580 ? 'Fair' : 'Poor'],
        [''],
        ['CREDIT FACTORS'],
        ['Factor', 'Value', 'Status'],
        ['Credit Utilization', `${utilization}%`, utilization <= 30 ? 'Good' : 'Needs Improvement'],
        ['Payment History', `${paymentHistory}%`, paymentHistory >= 95 ? 'Excellent' : 'Fair'],
        ['Credit Age', `${Math.floor(accountAge/12)} years ${accountAge%12} months`, accountAge >= 84 ? 'Good' : 'Building'],
        ['Hard Inquiries', inquiries, inquiries <= 2 ? 'Good' : 'High'],
        [''],
        ['12-MONTH PROJECTION'],
        ...(result?.projected_timeline || []).map((val, idx) => [`Month ${idx + 1}`, val])
      ];
      
      const csvContent = csvData.map(row => row.join(',')).join('\n');
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = `credit-score-data-${score}.csv`;
      link.click();
    } catch (error) {
      console.error('CSV Export Error:', error);
      alert('Failed to export CSV. Please try again.');
    } finally {
      setExporting(false);
    }
  };
  
  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
        {/* Background overlay */}
        <div 
          className="fixed inset-0 transition-opacity bg-gray-900 bg-opacity-75"
          onClick={onClose}
        />

        {/* Modal panel */}
        <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-md sm:w-full">
          {/* Header */}
          <div className="bg-gradient-to-r from-indigo-600 to-blue-600 px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Download className="w-6 h-6 text-white" />
                <h3 className="text-xl font-bold text-white">
                  Export Report
                </h3>
              </div>
              <button
                onClick={onClose}
                className="text-white hover:text-gray-200 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="px-6 py-6">
            <p className="text-sm text-gray-600 mb-6">
              Download your credit score report in your preferred format
            </p>
            
            <div className="space-y-3">
              {/* PDF Export */}
              <button
                onClick={exportToPDF}
                disabled={exporting}
                className="w-full p-4 bg-red-50 hover:bg-red-100 border-2 border-red-200 rounded-xl transition-all text-left group"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-red-100 rounded-lg">
                    <FileText className="w-6 h-6 text-red-600" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-red-900 text-lg">PDF Report</h4>
                    <p className="text-sm text-red-700">
                      Professional report with charts and insights
                    </p>
                  </div>
                  <Download className="w-5 h-5 text-red-600 group-hover:translate-y-0.5 transition-transform" />
                </div>
              </button>
              
              {/* CSV Export */}
              <button
                onClick={exportToCSV}
                disabled={exporting}
                className="w-full p-4 bg-green-50 hover:bg-green-100 border-2 border-green-200 rounded-xl transition-all text-left group"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-green-100 rounded-lg">
                    <Table className="w-6 h-6 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-green-900 text-lg">CSV Data</h4>
                    <p className="text-sm text-green-700">
                      Spreadsheet format for analysis
                    </p>
                  </div>
                  <Download className="w-5 h-5 text-green-600 group-hover:translate-y-0.5 transition-transform" />
                </div>
              </button>
            </div>
            
            {exporting && (
              <div className="mt-4 p-3 bg-blue-50 rounded-lg text-center">
                <div className="animate-spin inline-block w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full mb-2"></div>
                <p className="text-sm text-blue-800">Generating your report...</p>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="bg-gray-50 px-6 py-4">
            <p className="text-xs text-gray-600 text-center">
              💡 Reports are generated locally on your device for privacy
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExportReports;

