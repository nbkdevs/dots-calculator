"""Powerlifting DOTS score calculator (2020 official coefficients)."""

from .core import COEFFS, LB_TO_KG, calculate_dots, dots_coefficient, total_for_target_dots

__all__ = ["COEFFS", "LB_TO_KG", "calculate_dots", "dots_coefficient", "total_for_target_dots"]
__version__ = "1.0.0"
