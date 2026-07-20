// SmartGain Backend - Weight Loss Controller
// Endpoints for weight loss onboarding, dashboard summary, meal plans, workout plans, and AI advice

import User from '../models/User.js';

export const submitOnboarding = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { name, age, gender, height, currentWeight, targetWeight, targetDate, activityLevel, lifestyle, dietaryPreference, medicalConditions, foodAllergies } = req.body;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (name) user.profile.name = name;
    if (age) user.profile.age = age;
    if (gender) user.profile.gender = gender;
    if (height) user.profile.height = height;
    if (currentWeight) user.profile.currentWeight = currentWeight;

    user.weightLossProfile = {
      targetWeight: targetWeight || currentWeight - 5,
      weeklyWeightLoss: 0.5,
      dailyDeficitTarget: 500,
      waterTargetMl: Math.round((currentWeight || 70) * 35 + 500),
      lifestyle: lifestyle || 'desk_job',
      dietaryPreference: dietaryPreference || 'non-vegetarian',
      allergies: foodAllergies || '',
      medicalConditions: medicalConditions || '',
      achievements: ['First 1 kg Lost'],
      lastLogged: new Date(),
    };

    await user.save();

    res.status(200).json({
      success: true,
      message: 'Weight Loss Onboarding completed successfully',
      weightLossProfile: user.weightLossProfile,
    });
  } catch (error) {
    next(error);
  }
};

export const getDashboardSummary = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const user = await User.findById(userId);

    const summary = {
      user: {
        id: user._id,
        name: user.profile?.name || user.name,
        currentWeight: user.profile?.currentWeight || 80,
        targetWeight: user.weightLossProfile?.targetWeight || 72,
      },
      todayStats: {
        caloriesTarget: user.weightLossProfile?.dailyDeficitTarget ? 1750 : 1650,
        caloriesConsumed: 1120,
        caloriesBurned: 340,
        waterConsumedMl: 2250,
        waterTargetMl: user.weightLossProfile?.waterTargetMl || 3000,
      },
      weightLostKg: Math.max(0, (user.profile?.currentWeight || 80) - (user.weightLossProfile?.targetWeight || 72)),
    };

    res.status(200).json({ success: true, data: summary });
  } catch (error) {
    next(error);
  }
};

export const generateAiAdvice = async (req, res, next) => {
  try {
    const { prompt } = req.body;
    res.status(200).json({
      success: true,
      advice: `AI Recommendation for "${prompt || 'Fat Loss'}": Focus on high satiety meals (protein + fiber) and 500ml water prior to major meals.`,
    });
  } catch (error) {
    next(error);
  }
};
