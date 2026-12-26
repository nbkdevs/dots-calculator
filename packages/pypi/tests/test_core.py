from dots_score_calculator import calculate_dots, total_for_target_dots


def test_male_dots():
    res = calculate_dots(bodyweight=83, total=600, sex="male")
    assert 405 < res["dots"] < 407


def test_female_dots():
    res = calculate_dots(bodyweight=63, total=400, sex="female")
    assert 425 < res["dots"] < 445


def test_reverse_target():
    rev = total_for_target_dots(bodyweight=83, target_dots=400, sex="male")
    chk = calculate_dots(bodyweight=83, total=rev["required_total_kg"], sex="male")
    assert abs(chk["dots"] - 400) < 0.05
