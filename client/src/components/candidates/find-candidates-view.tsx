import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Building2, Search, Users, Eye, UserPlus } from "lucide-react";
import { api } from "@/lib/api";
import type { Company, Candidate } from "@shared/schema";

export default function FindCandidatesView() {
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const { data: companies = [] } = useQuery({
    queryKey: ["/api/companies"],
    queryFn: () => api.companies.getAll(),
  });

  const { data: candidates = [] } = useQuery({
    queryKey: ["/api/candidates"],
    queryFn: () => api.candidates.getAll(),
  });

  const filteredCompanies = companies.filter(company =>
    company.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Mock candidates from selected company (in real app this would be filtered by company)
  const companyCandidates = selectedCompany 
    ? candidates.slice(0, Math.min(selectedCompany.candidateCount ?? 0, 6))
    : [];

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-foreground">Find Candidates</h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[600px]">
        {/* Companies List */}
        <Card className="material-card lg:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Building2 className="w-5 h-5" />
              <span>Companies</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input
              placeholder="Search companies..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full"
            />
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {filteredCompanies.map((company) => (
                <div
                  key={company.id}
                  onClick={() => setSelectedCompany(company)}
                  className={`p-4 rounded-lg cursor-pointer transition-all duration-200 ${
                    selectedCompany?.id === company.id
                      ? 'bg-primary/10 border-2 border-primary'
                      : 'bg-accent/50 hover:bg-accent border-2 border-transparent'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-foreground">{company.name}</h4>
                      {company.description && (
                        <p className="text-sm text-muted-foreground mt-1">{company.description}</p>
                      )}
                    </div>
                    <div className="text-right">
                      <span className="text-sm font-medium text-foreground">{company.candidateCount}</span>
                      <p className="text-xs text-muted-foreground">candidates</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Candidates Display */}
        <Card className="material-card lg:col-span-2">
          <CardContent className="p-6 h-full">
            {selectedCompany ? (
              <div className="space-y-6 h-full">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                    <Building2 className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">{selectedCompany.name}</h3>
                    <p className="text-muted-foreground">{selectedCompany.candidateCount} candidates available</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-80 overflow-y-auto">
                  {companyCandidates.map((candidate, index) => (
                    <div key={index} className="bg-accent/30 p-4 rounded-lg border border-border">
                      <div className="flex items-center space-x-3 mb-3">
                        {candidate.photo ? (
                          <img 
                            src={candidate.photo} 
                            alt={`${candidate.name} from ${selectedCompany.name}`}
                            className="w-12 h-12 rounded-full object-cover"
                          />
                        ) : (
                          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                            <span className="text-primary font-bold">
                              {candidate.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                            </span>
                          </div>
                        )}
                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium text-foreground truncate">{candidate.name}</h4>
                          <p className="text-sm text-muted-foreground truncate">{candidate.job}</p>
                          <p className="text-xs text-muted-foreground">Previously at {selectedCompany.name}</p>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline" className="flex-1">
                          <Eye className="w-4 h-4 mr-1" />
                          View
                        </Button>
                        <Button size="sm" className="flex-1">
                          <UserPlus className="w-4 h-4 mr-1" />
                          Add
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <Search className="w-16 h-16 text-muted-foreground/50 mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-2">Select a Company</h3>
                <p className="text-muted-foreground max-w-sm">
                  Choose a company from the list to view available candidates from their talent pool
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
