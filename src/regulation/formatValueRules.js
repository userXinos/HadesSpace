// noinspection SpellCheckingInspection, JSUnresolvedReference

import { RouterLink } from 'vue-router';
import i18n from '@Utils/Vue/i18n';
import { useStore } from 'vuex';
import Icon from '@/components/Icon.vue';
import sec2str from '@Utils/sec2str';

import locKeys from '@Regulation/locKeys.mjs';
import formatValueRulesTime from '@Regulation/formatValueRulesTime.mjs';
import globals from '@Data/globals.js';
import stars from '@Data/stars.js';
import planets from '@Data/planets.js';

const { t } = i18n.global;
const numberFormat = new Intl.NumberFormat('ru-RU').format;
const WSFactror = stars.WhiteStar.TimeSlowdownFactor / 100;

export default [

    ...formatValueRulesTime.map(([keys, formatter]) => [
        keys,
        (v) => Array.isArray(v) ? v.map((e) => sec2str(formatter(e, globals))).join(', ') : sec2str(formatter(v, globals)),
    ]),

    [
        [
            'TradeBurstShipmentBonus',
            'WaypointShipmentRewardBonus',
            'IncreaseSectorHydroPct',
            'HydroUploadPct',
            'CreditIncomeModifier',
            'FuelIncomeModifier',
            'CreditStorageModifier',
            'FuelStorageModifier',
            'CreditShipmentModifier',
            'FuelShipmentModifier',
            'CancelBuildRefundPct',
            'BlueStar_MaxHydroPerDayPct',
            'UnityMaxDamageIncreasePct',
            'BlueStar_SPFactor',
            'MaxRelicSpeedIncrease',
            'ArtifactBoostPct',
            'LinkDPSBoostPct',
            'SpeedModifierPct',
            'MirrorDamageAsAOE',
            'DRSArtifactBonus',
            'MassMiningRatePct',
            'RelayBonusPct',
            'RushRSSpeedIncr',
            'RushYSSpeedIncr',
            'RushYSHydroDc',
            'RushRSHydroDc',
            'BaseArtifactYieldBonus',
            'MaxArtifactYieldBonus',
            'DroneDeliveryBonus',
            'HydroDeliveryBonus',
            'SolitudeDPSBoost',
            'FortifyDamageAmpFactor',
            'HydroCostModifierPct',
            'EMPResist',
            'EquipHPBoostPct',
            'UnityPct',
            'ActiveWRangeIncrPct',
            'ShipmentCloneVal',
            'ShipYieldImprovementPct',
            'MaxSectorHullHealPct',
            'MaxSectorHullDmgPct',
            'RocketHPBoostPct',
            'ProjectileSpeedIncrPct',
            'DeltaSpeedIncr',
            'DeltaDamageIncr',
            'CROIDBoostPct',
            'SectorHydroBlastYieldPct',
            'WeaponHealRate',
            'QSHydroBonusPct',
            'QSShipmentBonusPct',
            'MirrorPiercePct',
            'MirrorShieldRestorePct',
        ],
        (v) => `${v}%`,
    ],
    [
        [
            'AllowAdditionalBuildingsAtMaxLevel',
            'DeactivateOnJump',
            'PreventUseOnWsJumpgate',
            'StopCountdownOnDisable',
            'IsAreaShield',
            'BSOnly',
            'IsStealth',
            'DisableActivationDuringPrep',
            'BondOverridesBarrier',
            'IgnoreBarrier',
            'LeapBreaksBond',
            'BondBreaksBond',
            'TeleportBreaksBond',
            'RequiresEmptySector',
            'CanCancelBuild',
            'AllowMoveInSameSectorOnly',
            'BuyInPairs',
            'RequiresStarSector',
            'DronesIgnoreBarrier',
            'ReqUniqueCargo',
            'ApplyModuleOnDockedObjectDestroy',
            'CenterPlacement',
            'RequiresSectorDistance',
            'QSMultiUse',
        ],
        (v) => v ? t('YES') : t('NO'),
    ],
    [
        [
            'EffectRadius',
            'DamageRange',
            'DamageRangeWhenNeutralized',
            'AttackRange',
            'LinkWeaponRange',
            'ImpulseRange',
            'AdditionalRangesPerLink',
            'WSDispatchAOERange',
            'LeapAOERange',
            'RadialMoveRadius',
            'MinEffectRadius',
            'BlastDroneDamageRange',
            'BlastDroneTriggerDist',
            'OnDeathHealRange',
        ],
        (v) => t('TID_DISTANCE', [v / 10]),
    ],
    [
        ['DPS_WS', 'AddDPSPerTarget_WS', 'LinkDPSBoostWS', 'RampDPS_WS0', 'RampDPS_WS1', 'RampDPS_WS2', '_RampDPS_WS0', '_RampDPS_WS1', '_RampDPS_WS2'],
        (v) => numberFormat(v * WSFactror),
    ],
    [
        ['BlueStar_HydroPctPerPos'],
        (v) => `${v / 10}%`,
    ],
    [
        ['ImpulseSpeedup'],
        (v) => `+${v}%`,
    ],
    [
        ['BlueStar_CreditPctPerPos'],
        (v) => `${v / 2}%`,
    ],
    [
        ['RushWSSpeedIncrPR'],
        (v) => t('TID_MODULE_RUSH_SPEED_INCR_VAL_PER_SHIPMENT_WS', [v]),
    ],
    [
        ['SecurityRating'],
        (v) => {
            return t(`TID_SECURITY_RATING_${['S', 'PS', 'NS'][v]}`);
        },
    ],
    [
        ['BSAnomaly'],
        (v) => v ? '✓' : '',
    ],
    [
        ['FuelUseIncrease', 'FuelUsePer5000Distance'],
        (v) => `${v / 5}/100${t('AU')}`,
    ],
    [
        ['TimeSlowdownFactor'],
        (v) => `x${v}`,
    ],
    [
        ['MovementSlowdown', 'DamageReduceFactor', 'MotionShieldPct', 'QSAlphaShieldPct', 'EnemyShieldReductionPct'],
        (v) => `${(v > 0) ? (100 - v) : v}%`,
    ],
    [
        ['MiningSpeedModifierPct', 'DamageAmplifyFactor', 'WeaponDamageMod'],
        (v) => `x${v / 100}`,
    ],
    [
        ['TID', 'TID2', 'TID_Description', 'DNDiff'],
        (v) => !Array.isArray(v) ? t(v) : undefined,
    ],
    [
        ['ExtraProjectileStrengths', 'ExpiryAOEPctOfMaxHP'],
        (v) => Array.isArray(v) ?
            v.map((e) => Array.isArray(e) ? e.map((n) => `${n}%`).join(' / ') : `${e}%`).join(' / ') :
            `${v}%`,
    ],
    [
        ['BaseType'],
        (v) => v ? `${v.NumBases} ${t(v.TID)}` : '',
    ],
    [
        ['MiningPeriod_WS'],
        (v) => (60 * (100 / (v * 10))).toFixed(1),
    ],
    [
        ['MiningPeriod'],
        (v) => (60 * (100 / v)).toFixed(1),
    ],
    [
        ['OnBoardHydroMax'],
        (v) => `${(v / 30).toFixed(1)}/${t('TID_SECOND_ABBREVIATION')}`,
    ],
    [
        ['InitialModule', 'Name'],
        (v) => t(locKeys[v] || v),
    ],
    [
        ['PassiveIncomeModifier'],
        (v) => `+${v - 100}%`,
    ],
    [
        ['PreparationTimeHours'],
        (v) => `${v} ${ t('TID_HOUR_ABBREVIATION')}`,
    ],
    [
        ['HealRate'],
        (v) => v / 200,
    ],
    [
        ['QSHydroBonusReq'],
        (v) => numberFormat(v / 1_000),
    ],
    [
        ['Speed_WS'],
        (v) => `${Math.round(v * WSFactror / 10)} ${t('AU')}`,
    ],
    [
        ['Speed'],
        (v) => `${Math.round(v / 10)} ${t('AU')}`,
    ],
    [
        ['MinScannerLevel'],
        (v) => v + 1,
    ],
    [
        ['SlotsUsed'],
        (v) => t('TID_TRADE_DLG_ITEM_WEIGHT', [v]),
    ],
    [
        ['*'],
        (v) => (v.length) ? v.join('-') : '',
        ['CombatBlueprints', 'UtilityBlueprints', 'SupportBlueprints'],
    ],
    [
        ['ActivationType'],
        (v) => v === 'Passive' ? t('TID_MODULE_TYPE_PASSIVE') : (v === 'Activated' ? t('TID_MODULE_TYPE_ACTIVATED') : v),
    ],
    [
        ['CerbGroup'],
        (v) => Object.entries(v)
            .filter(([k]) => k !== 'Name') //                          NumCERBER_NAMEs
            .map(([k, v]) => `${t(locKeys[k.replace(/^Num(.+?)s?$/, '$1')] || k)}: ${v}`)
            .join(', '),
    ],
    [
        ['Model'],
        (v) => (createElement) => createElement(Icon, {
            name: v,
            dir: 'game/Ships',
        }),
    ],
    [
        ['*'],
        (modules) => (createElement) => modules == null ? null : (
            createElement('div', null,
                modules.map((mod) => (
                    createElement(RouterLink, { to: `/${mod.SlotType}#${mod.Name}` },
                        createElement(Icon, { name: mod.Icon, dir: 'game/Modules' }),
                        useStore().state.userSettings.compactModulesByArtTypeTable ? null : createElement('p', null, t(mod.TID)),
                    )
                )),
            )
        ),
        ['ModulesByArtType'],
    ],
    [
        ['ConceptImage'],
        (v) => (createElement) => createElement('a', {
            href: new URL(`../img/game/portraits/${v}.png`, import.meta.url).href,
            target: '_blank',
        }, t('OPEN')),
    ],
    [
        ['PlanetTypes'],
        (v) => {
            const getName = (k) => (k in planets) ? t(planets[k].TID) : k;
            if (Array.isArray(v)) {
                return v.map((e) => getName(e)).join(', ');
            }
            return getName(v);
        },
    ],
    [
        ['CreditsPerHour', 'FuelPerHour'],
        (v) => t('TID_INFO_VALUE_PER_HR', [v]),
    ],
    [
        ['ShipmentsCRValuePerDay', 'TotalShipmentCRPerDay'],
        (v) => t('TID_INFO_VALUE_PER_DAY', [numberFormat(v)]),
    ],
    [
        ['NewModuleSlots'],
        (v) => {
            return (Array.isArray(v) ? v : [v])
                .map((e) => `+ ${t(locKeys[e] || e)}`)
                .join(', ');
        },
    ],
    [
        [
            'Influence',
            'RegularInfuenceRange',
            'InfluenceAwardThreshold',
            'RSLevel',
        ],
        formatMixMax,
    ],
    [
        ['valueZ'],
        formatMixMax,
        ['EntrustArtifacts'],
    ],
    [
        ['JumpCostTransport', 'JumpCostMiner', 'JumpCostBattleship'],
        (v) => (Array.isArray(v)) ? v.join('>') : v,
        ['RedStar', 'DarkRedStar'],
    ],
];

function formatMixMax(v) {
    if (!v) return '';
    if (!Array.isArray(v)) return v;

    return v.filter((e) => e).map(numberFormat).join('-');
}
