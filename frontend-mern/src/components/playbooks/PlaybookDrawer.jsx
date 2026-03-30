import { useState, useEffect } from 'react';
import { 
  X, 
  ShieldAlert, 
  Server, 
  Clock, 
  Radio, 
  FileText,
  ListChecks,
  Lightbulb,
  UserPlus,
  ArrowUpCircle,
  CheckCircle,
  // Block,
  Loader2
} from 'lucide-react';
import { cn } from '../../utils/utils';
import { getPlaybook } from '../../data/playbooks';
import { getPlaybookSlug } from '../../data/playbookMap';

const severityConfig = {
  CRITICAL: {
    bg: 'bg-destructive/20',
    border: 'border-destructive/50',
    text: 'text-destructive',
    badge: 'bg-destructive text-white'
  },
  HIGH: {
    bg: 'bg-orange-500/20',
    border: 'border-orange-500/50',
    text: 'text-orange-500',
    badge: 'bg-orange-500 text-white'
  },
  MEDIUM: {
    bg: 'bg-amber-500/20',
    border: 'border-amber-500/50',
    text: 'text-amber-500',
    badge: 'bg-amber-500 text-white'
  },
  LOW: {
    bg: 'bg-blue-500/20',
    border: 'border-blue-500/50',
    text: 'text-blue-500',
    badge: 'bg-blue-500 text-white'
  }
};

export function PlaybookDrawer({ 
  isOpen, 
  onClose, 
  alert,
  onAction
}) {
  const [activeTab, setActiveTab] = useState('steps');
  const [actionLoading, setActionLoading] = useState(null);
  const [completedSteps, setCompletedSteps] = useState([]);

  useEffect(() => {
    if (!isOpen) {
      setActiveTab('steps');
      setCompletedSteps([]);
    }
  }, [isOpen]);

  if (!isOpen || !alert) return null;

  const playbookSlug = getPlaybookSlug(alert.type);
  const playbook = getPlaybook(playbookSlug);
  const config = severityConfig[alert.severity] || severityConfig.MEDIUM;

  const handleAction = async (action) => {
    setActionLoading(action);
    await new Promise(resolve => setTimeout(resolve, 1000));
    if (onAction) {
      onAction(action, alert);
    }
    setActionLoading(null);
  };

  const toggleStep = (stepId) => {
    setCompletedSteps(prev => 
      prev.includes(stepId)
        ? prev.filter(id => id !== stepId)
        : [...prev, stepId]
    );
  };

  return (
    <>
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-opacity duration-300"
        onClick={onClose}
      />
      
      <div className="fixed top-0 right-0 h-full w-[600px] max-w-[90vw] bg-background border-l border-white/10 z-50 shadow-2xl flex flex-col">
        <div className="flex items-center justify-between p-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className={cn(
              'w-10 h-10 rounded-lg flex items-center justify-center',
              config.bg,
              'border',
              config.border
            )}>
              <ShieldAlert className={cn('w-5 h-5', config.text)} />
            </div>
            <div>
              <h2 className="font-bold text-foreground">Playbook Response</h2>
              <p className="text-xs text-muted-foreground">{playbook.title}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">
          <div className="p-4 border-b border-white/10">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Alert Details
              </span>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              <div className={cn(
                'p-3 rounded-lg border',
                config.bg,
                config.border
              )}>
                <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
                  <ShieldAlert className="w-3 h-3" />
                  Severity
                </div>
                <span className={cn(
                  'px-2 py-0.5 rounded text-xs font-bold',
                  config.badge
                )}>
                  {alert.severity}
                </span>
              </div>

              <div className="p-3 rounded-lg border bg-white/5 border-white/10">
                <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
                  <Radio className="w-3 h-3" />
                  Status
                </div>
                <span className="px-2 py-0.5 rounded text-xs font-bold bg-emerald-500/20 text-emerald-500">
                  {alert.status}
                </span>
              </div>

              <div className="p-3 rounded-lg border bg-white/5 border-white/10">
                <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
                  <ShieldAlert className="w-3 h-3" />
                  Threat Type
                </div>
                <span className="text-sm font-semibold text-foreground">{alert.type}</span>
              </div>

              <div className="p-3 rounded-lg border bg-white/5 border-white/10">
                <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
                  <Server className="w-3 h-3" />
                  Source IP
                </div>
                <span className="text-sm font-mono text-foreground">{alert.sourceIp}</span>
              </div>

              <div className="p-3 rounded-lg border bg-white/5 border-white/10 col-span-2">
                <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
                  <Clock className="w-3 h-3" />
                  Timestamp
                </div>
                <span className="text-sm text-foreground">{alert.timestamp}</span>
              </div>

              <div className="p-3 rounded-lg border bg-white/5 border-white/10 col-span-2">
                <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
                  <FileText className="w-3 h-3" />
                  Description
                </div>
                <p className="text-sm text-foreground">{alert.description}</p>
              </div>
            </div>
          </div>

          <div className="p-4">
            <div className="flex gap-1 mb-4 p-1 bg-white/5 rounded-lg">
              {['steps', 'recommendations'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={cn(
                    'flex-1 py-2 px-3 rounded-md text-sm font-medium transition-all',
                    activeTab === tab 
                      ? 'bg-primary text-white shadow-lg' 
                      : 'text-muted-foreground hover:text-foreground'
                  )}
                >
                  {tab === 'steps' ? 'Response Steps' : 'Recommendations'}
                </button>
              ))}
            </div>

            {activeTab === 'steps' && (
              <div className="space-y-2">
                {playbook.steps.map((step, index) => {
                  const isCompleted = completedSteps.includes(step.id);
                  const isCritical = step.critical;
                  
                  return (
                    <div
                      key={step.id}
                      onClick={() => toggleStep(step.id)}
                      className={cn(
                        'p-3 rounded-lg border transition-all cursor-pointer',
                        'hover:bg-white/5',
                        isCompleted 
                          ? 'bg-emerald-500/10 border-emerald-500/30' 
                          : 'bg-white/5 border-white/10',
                        isCritical && !isCompleted && 'border-l-4 border-l-destructive'
                      )}
                    >
                      <div className="flex items-start gap-3">
                        <div className={cn(
                          'flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold',
                          isCompleted 
                            ? 'bg-emerald-500 text-white' 
                            : 'bg-white/10 text-muted-foreground'
                        )}>
                          {isCompleted ? <CheckCircle className="w-4 h-4" /> : index + 1}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <h4 className={cn(
                              'font-semibold text-sm',
                              isCompleted ? 'text-emerald-500' : 'text-foreground'
                            )}>
                              {step.title}
                            </h4>
                            {isCritical && (
                              <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-destructive/20 text-destructive">
                                CRITICAL
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-muted-foreground mt-0.5">
                            {step.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {activeTab === 'recommendations' && (
              <div className="space-y-2">
                {playbook.recommendations.map((rec, index) => (
                  <div
                    key={index}
                    className="p-3 rounded-lg border bg-white/5 border-white/10"
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
                        <Lightbulb className="w-3 h-3 text-primary" />
                      </div>
                      <p className="text-sm text-foreground">{rec}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="p-4 border-t border-white/10 bg-background/50">
          <div className="flex gap-2">
            <button
              onClick={() => handleAction('block')}
              disabled={!!actionLoading}
              className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg font-semibold text-sm bg-destructive/20 hover:bg-destructive/30 text-destructive transition-all disabled:opacity-50"
            >
              {actionLoading === 'block' ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Block className="w-4 h-4" />
              )}
              Block IP
            </button>
            
            <button
              onClick={() => handleAction('assign')}
              disabled={!!actionLoading}
              className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg font-semibold text-sm bg-primary/20 hover:bg-primary/30 text-primary transition-all disabled:opacity-50"
            >
              {actionLoading === 'assign' ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <UserPlus className="w-4 h-4" />
              )}
              Assign
            </button>
            
            <button
              onClick={() => handleAction('escalate')}
              disabled={!!actionLoading}
              className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg font-semibold text-sm bg-amber-500/20 hover:bg-amber-500/30 text-amber-500 transition-all disabled:opacity-50"
            >
              {actionLoading === 'escalate' ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <ArrowUpCircle className="w-4 h-4" />
              )}
              Escalate
            </button>
            
            <button
              onClick={() => handleAction('resolve')}
              disabled={!!actionLoading}
              className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg font-semibold text-sm bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-500 transition-all disabled:opacity-50"
            >
              {actionLoading === 'resolve' ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <CheckCircle className="w-4 h-4" />
              )}
              Resolve
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
