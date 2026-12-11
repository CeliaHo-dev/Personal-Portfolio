import React from "react";

import type { MediaPlan, MediaPlanChannel } from "@/data/projects";

interface MediaPlanBoardProps {
    plan: MediaPlan;
}

const FUNNEL_COLORS: Record<MediaPlanChannel["funnel"], string> = {
    Awareness: "#9293FA",
    Consideration: "#B48CC8",
    Conversion: "#E7B8D6",
};

const WEIGHT_OPACITY = [0, 0.28, 0.6, 1];

/**
 * Visual media plan: budget split by channel, a weekly flighting chart, and a KPI framework table.
 */
export default function MediaPlanBoard({ plan }: MediaPlanBoardProps): React.ReactElement {
    const weeks = Array.from({ length: plan.totalWeeks }, (_, i) => i + 1);
    const maxShare = Math.max(...plan.channels.map((channel) => channel.share), 1);
    const channelFunnel = plan.channels.reduce<Record<string, MediaPlanChannel["funnel"]>>((acc, channel) => {
        acc[channel.channel] = channel.funnel;
        return acc;
    }, {});

    return (
        <div id="media-plan-board" className="space-y-5">
            <div className="rounded-[16px] border border-border/50 bg-card p-6 shadow-[0_4px_24px_rgba(0,0,0,0.12)]">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between mb-5">
                    <div>
                        <div className="text-[12px] font-semibold text-purple-lt uppercase tracking-[1.8px]">Budget Split</div>
                        <div className="mt-1 text-[22px] font-extrabold text-white tracking-tight">{plan.budgetLabel}</div>
                    </div>
                    <div className="flex flex-wrap gap-3 text-[11px] text-slate">
                        {(Object.keys(FUNNEL_COLORS) as MediaPlanChannel["funnel"][]).map((stage) => (
                            <span key={stage} className="inline-flex items-center gap-1.5">
                                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: FUNNEL_COLORS[stage] }} />
                                {stage}
                            </span>
                        ))}
                    </div>
                </div>

                <div className="flex h-3 w-full overflow-hidden rounded-full bg-bg3" role="img" aria-label="Budget split by channel">
                    {plan.channels.map((channel, index) => (
                        <div
                            key={channel.channel}
                            className={index > 0 ? "border-l-2 border-card" : undefined}
                            style={{ width: `${channel.share}%`, backgroundColor: FUNNEL_COLORS[channel.funnel] }}
                        />
                    ))}
                </div>

                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                    {plan.channels.map((channel) => (
                        <div key={channel.channel}>
                            <div className="flex items-baseline justify-between gap-3">
                                <span className="text-[14px] font-bold text-white">{channel.channel}</span>
                                <span className="text-[13px] text-muted/85 tabular-nums">
                                    <span className="font-bold text-white">{channel.share}%</span> · {channel.amount}
                                </span>
                            </div>
                            <div className="mt-1.5 h-1.5 w-full rounded-full bg-bg3">
                                <div
                                    className="h-full rounded-full"
                                    style={{ width: `${(channel.share / maxShare) * 100}%`, backgroundColor: FUNNEL_COLORS[channel.funnel] }}
                                />
                            </div>
                            <p className="mt-1.5 text-[12px] text-slate leading-[1.6]">
                                {channel.role} · <span className="text-purple-lt">{channel.kpi}</span>
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            <div className="rounded-[16px] border border-border/50 bg-card p-6 shadow-[0_4px_24px_rgba(0,0,0,0.12)]">
                <div className="text-[12px] font-semibold text-purple-lt uppercase tracking-[1.8px] mb-5">Flighting</div>
                <p className="mb-3 text-[11px] text-slate sm:hidden">Swipe to see all {plan.totalWeeks} weeks →</p>
                <div className="overflow-x-auto">
                    <div className="min-w-[640px]">
                        <div className="grid gap-1" style={{ gridTemplateColumns: `150px repeat(${plan.totalWeeks}, minmax(0, 1fr))` }}>
                            <div />
                            {plan.phases.map((phase) => (
                                <div
                                    key={phase.name}
                                    className="rounded-[8px] bg-purple/10 px-2 py-2 text-center"
                                    style={{ gridColumn: `span ${phase.span} / span ${phase.span}` }}
                                >
                                    <div className="text-[11px] font-bold text-white leading-tight">{phase.name}</div>
                                    <div className="text-[10px] text-purple-lt mt-0.5">{phase.weeks} · {phase.budgetShare}% of budget</div>
                                </div>
                            ))}

                            <div />
                            {weeks.map((week) => (
                                <div key={week} className="py-1 text-center text-[10px] text-slate tabular-nums">W{week}</div>
                            ))}

                            {plan.flighting.map((row) => (
                                <React.Fragment key={row.channel}>
                                    <div className="flex items-center pr-2 text-[12px] font-medium text-muted/90">{row.channel}</div>
                                    {row.weights.map((weight, index) => (
                                        <div
                                            key={`${row.channel}-${index}`}
                                            className="h-7 rounded-[6px] bg-bg3"
                                            title={`${row.channel} · W${index + 1} · weight ${weight}/3`}
                                        >
                                            <div
                                                className="h-full w-full rounded-[6px]"
                                                style={{
                                                    backgroundColor: FUNNEL_COLORS[channelFunnel[row.channel] ?? "Awareness"],
                                                    opacity: WEIGHT_OPACITY[weight] ?? 0,
                                                }}
                                            />
                                        </div>
                                    ))}
                                </React.Fragment>
                            ))}
                        </div>
                    </div>
                </div>
                <p className="mt-4 text-[12px] text-slate leading-[1.6]">Brighter cells mean heavier weekly weight. Dark cells mean the channel is off air.</p>
            </div>

            <div className="rounded-[16px] border border-border/50 bg-card p-6 shadow-[0_4px_24px_rgba(0,0,0,0.12)]">
                <div className="text-[12px] font-semibold text-purple-lt uppercase tracking-[1.8px] mb-5">KPI Framework</div>
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[560px] text-left text-[13px]">
                        <thead>
                            <tr className="text-[11px] uppercase tracking-[1.2px] text-slate">
                                <th className="pb-3 pr-4 font-semibold">Stage</th>
                                <th className="pb-3 pr-4 font-semibold">KPI</th>
                                <th className="pb-3 pr-4 font-semibold">Target</th>
                                <th className="pb-3 font-semibold">Measured by</th>
                            </tr>
                        </thead>
                        <tbody>
                            {plan.kpis.map((kpi) => (
                                <tr key={kpi.metric} className="border-t border-border/40">
                                    <td className="py-3 pr-4">
                                        <span className="inline-flex items-center gap-1.5 text-muted/90">
                                            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: FUNNEL_COLORS[kpi.stage] }} />
                                            {kpi.stage}
                                        </span>
                                    </td>
                                    <td className="py-3 pr-4 text-white">{kpi.metric}</td>
                                    <td className="py-3 pr-4 font-bold text-gradient">{kpi.target}</td>
                                    <td className="py-3 text-slate">{kpi.measuredBy}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
